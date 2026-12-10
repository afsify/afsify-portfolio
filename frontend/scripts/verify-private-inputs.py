"""Check local release files against confidential inputs without logging client data."""
from hashlib import sha256, new as new_hash
from pathlib import Path
import base64
import subprocess

frontend = Path(__file__).resolve().parents[1]
root = frontend.parent
references = list((root / "project-images").rglob("*"))
private = [file for file in references if file.is_file()]
assert private, "Local reference collection required for the confidential-input audit"

def git(*args):
    return subprocess.check_output(["git", "-C", str(root), *args])

tracked = git("ls-files", "-z").decode().split(chr(0))
assert not any(p.startswith(("project-images/", "project-images.", "private-references/"))
               or "/.local-backups/" in "/" + p for p in tracked)
# Compare content identities as well as paths, including renamed files in history.
algorithm = git("rev-parse", "--show-object-format").decode().strip()
history = {line.split(b" ", 1)[0].decode() for line in git("rev-list", "--objects", "--all").splitlines()}
index = {entry.split(maxsplit=2)[1].decode() for entry in git("ls-files", "--stage", "-z").split(bytes([0])) if entry}
for file in private:
    data = file.read_bytes()
    oid = new_hash(algorithm, f"blob {len(data)}".encode() + bytes([0]) + data).hexdigest()
    assert oid not in history and oid not in index, "Original reference found in Git"
    assert git("check-ignore", "--", file.relative_to(root).as_posix())

by_size = {file.stat().st_size for file in private}
digests = {sha256(file.read_bytes()).digest() for file in private}
# A short prefix after the PNG header could be shared by unrelated images.
# Use a payload segment later in the file to detect embedded base64 originals.
markers = {base64.b64encode(file.read_bytes())[2048:2176] for file in private}
markers.update(file.name.encode() for file in private)
markers.add(b"project-images/")
markers.discard(b"")
checked = 0
for folder in [frontend / "public", frontend / ".next/server", frontend / ".next/static"]:
    assert folder.is_dir(), "Production build and public folder required"
    for file in folder.rglob("*"):
        if not file.is_file():
            continue
        assert file.name.encode() not in markers, "Private filename in release output"
        if file.stat().st_size in by_size:
            assert sha256(file.read_bytes()).digest() not in digests, "Private image in release output"
        if file.suffix.lower() in {".js", ".json", ".html", ".rsc", ".txt", ".map", ".css", ".svg"}:
            payload = file.read_bytes()
            assert not any(mark in payload for mark in markers), "Private reference embedded in release output"
        checked += 1
print(f"PASS: {len(private)} private inputs ignored and untracked; {checked} public and build files checked.")
