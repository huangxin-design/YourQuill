# Start your first Your Quill workspace on Linux

Run these commands from the repository root. If you already built the server and its plugins, skip to [Create a workspace](#create-a-workspace).

## Build the server

This example uses CMake 3.26 or newer, Git, GCC 16 with C++26 reflection, Make and pkg-config. Install the development packages for Lua, TBB, Log4cpp, SQLite, curl, Graphviz and ImageMagick (Magick++). The server also uses Perl and Graphviz's `dot` executable.

CMake looks for `yq-toolbox/standard.cmake`. If you already have a recursive [toolbox checkout](https://github.com/spaceape3001/yq-toolbox), you can link it at `yq-toolbox`. Otherwise, run this once.

```sh
git clone --recurse-submodules https://github.com/spaceape3001/yq-toolbox.git yq-toolbox
```

```sh
CC=gcc-16 CXX=g++-16 cmake -S . -B build/Debug -DFeature_SDK=OFF
cmake --build build/Debug --target yserver stdquill stdplot --parallel 3
```

Keep the final directory name `Debug` or `Release`. The build uses it to select the configuration. Building just `yserver` leaves out the plugins that provide the web pages and plot features. Run it from the build tree so it can find `bin/plugin/yserver/`, and keep the source tree's `share/` directory available.

## Create a workspace

Use a new directory for the example. The server scans the workspace recursively and listens on all IPv4 interfaces. Other machines on your network may be able to reach it.

```sh
workspace=$(mktemp -d "$HOME/YourQuill-XXXXXX") &&
  cp share/example/original-yquill "$workspace/.yquill" &&
  printf 'Workspace: %s\n' "$workspace"
```

Keep the printed path to reopen the same project later. For fan fiction, use `share/example/fanfic-yquill` in the copy command instead. Both examples load the plot template.

You can edit the name, author and port in `$workspace/.yquill` before starting. Keep the file's LF line endings. With CRLF, a carriage return can become part of the project name.

```sh
build/Debug/bin/yserver "$workspace"
```

After the initial scan, open [the home page](http://localhost:25505/). With the original example unchanged, you should see **Welcome to MyOriginalUniverse**. You can also check [the workspace name](http://localhost:25505/api/wksp/name) or browse [files and folders](http://localhost:25505/file/explore).

Press Ctrl+C in the server terminal to stop. Restart after changing `.yquill`. If you run several workspaces at once, give each a different unused port and use that port in the browser.
