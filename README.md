# Friday Ship Lie-Off

One line, 140 characters or fewer: the most convincing lie a developer
tells themselves right before shipping on a Friday.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program writes the line to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`
(default `/output`) and refuses to write a line outside the 1-140
character gate.
