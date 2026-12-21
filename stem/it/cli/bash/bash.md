# Bash Shortcuts
|Shortcuts|Function|
|:---:|:---:|
|`Ctrl + R`|Search the command history as you type|
|`Ctrl + U/K`|Cut text from the cursor to the beginning (U) or end (K) of the line|
|`Ctrl + W`|Cut the word before the cursor|
|`Ctrl + Y`|Paste the most recently cut text (Yank)|

- ### [CLI Shortcuts](../cli.md#cli-shortcuts)

# Operator
|Operators|Description|Example|
|:---:|:---:|:---|
|`<command_1> ; <command_2>`|Command separator, runs multiple commands sequentially|`cd /log ; ls`|
|`<command_1> && <command_2>`|Logical AND, runs the second command only if the first succeeds|`apt update && apt upgrade`|
|`<command_1> \|\| <command_2>`|Logical OR, runs the second command only if the first fails|`mkdir /data \|\| echo "Failed"`|
|`<command_1> \| <command_2>`|Pipe, passes the output of one command as input to the next|`ps aux \| grep ssh`|
|`<command> &`|Runs the command in the background|`sleep 10 &`|
- ### Redirection Operators
    |Operators|Description|Example|
    |:---:|:---:|:---|
    |`<command> < <file>`|Standard input redirection, reads input from a file instead of the keyboard|`sort < names.txt`|
    |`<command> > <file>`|Standard output redirection, writes output to a file (overwrites existing content)|`ls -la > files.txt`|
    |`<command> >> <file>`|Standard output append, appends output to the end of a file without overwriting|`echo "done" >> log.txt`|
    |`<command> 2> <file>`|Standard error redirection, writes error messages to a file (overwrites existing content)|`find / -name "*.conf" 2> errors.log`|
    |`<command> 2>> <file>`|Standard error append, appends error messages to the end of a file without overwriting|`apt update 2>> /dev/null`|
    |`<command> &> <file>`||
    |`<command> &>> <file>`||
    |`<command> << <delimiter>`|Here Document, passes a multi-line block of text as standard input until a delimiter is reached|`cat << EOF > config.txt`<br>`host=localhost`<br>`port=8080`<br>`EOF`|
    - #### `>&`
        |Operators|Description|Example|
        |:---:|:---:|:---|
        |`2>&1`|||
        |`>&2`|||
        |`<command> >& <file>`|||
- ### Command Grouping
    |Operators|Description|Example|
    |:---:|:---:|:---:|
    |`( <commands...> )`|Executes commands in a subshell<br>(variable changes and directory shifts do not affect the parent shell)|`( cd /tmp && ls ) > files.txt`|
    |`{ <commands...>; }`|Executes commands in the current shell<br>(changes persist)|`{ echo "Start"; date; } >> log.txt`|
- ### Command Grouping
    |Operators|Description|Example|
    |:---:|:---:|:---:|
    |`( <commands...> )`||
    |`{ <commands...>; }`||
- ### eXtended ARGuments (xargs)
    |Command|Description|Example|
    |:---:|:---:|:---:|
    |`<command_1>  \| xargs [options] <command_2>`|

# Path
|Path|Description|
|:---:|:---:|
|`/`|Root Directory or Path Separator|
|`.`|Current Directory|
|`..`|Parent Directory|
|`~`|Current User's Home Directory|
|`~username`|`username`'s Home Directory|
- ### Example
    ```bash
    # Current Path：/Root/1/2/3/4/4-1.txt

    / # /Root

    . # /Root/1/2/3/4
    ./4-2.txt # /Root/1/2/3/4/4-2.txt

    .. # /Root/1/2/3
    ../.. # /Root/1/2
    ../../.. # /Root/1
    ../3-1.txt # /Root/1/2/3/3-1.txt
    ../../../1-1.txt # /Root/1/1-1.txt
    ```

# Brace Expansion
|Brace|Description|Example|
|:---:|:---:|:---:|
|`{}`|Combinations of multiple independent strings|`{a,b,c}`, `{,sui}`, `s/c/{1,2}.txt`, `{A{1,2},b}{c,d}`|
|`{..}`|Sequences of numbers or letters with a specified range|`{a..c}`, `{3..5}`|
- ### Example
    ```bash
    echo {a{1,2},b,c} # echo a1 a2 b c
    echo {A..C}{1,2} # echo A1 A2 B1 B2 C1 C2
    echo {a,b}{1,2}{c,d} # echo a1c a1d a2c a2d b1c b1d b2c b2d
    cp file{,_copy}.txt # cp file.txt file_copy.txt
    rm s/g/f/{a,b}.jpg # rm s/g/f/a.jpg s/g/f/b.jpg
    mv f/m/{a,b}{1,2} src/ # mv f/m/a1 f/m/a2 f/m/b1 f/m/b2 src/
    ```

# Selection in Bash
- ### If else
- ### Case

# Loop in Bash
- ### For
- ### While
- ### Until

# Variable in Bash
|Command|Description|Example|
|:---:|:---:|:---:|
|`=`|||
|`set`|||
|`unset`|||
|`read`|||
|`local`|||
|`export`|||
|`env`|||
- ### Declare
    |Command|Description|Example|
    |:---:|:---:|:---:|
    |`declare`|||

# Basic Command in Bash
- ### Help
    |Command|Description|Example|
    |:---:|:---:|:---:|
    |`help <command_name>`|display information about commands|`help ping`|
- ### Type
    |Command|Description|Example|
    |:---:|:---:|:---:|
    |`type [options] <command_name>`|display information about command type|`type ping`|
    - #### Options
        |Options|Description|
        |:---:|:---:|
        |`-a`|List all matching types that have the same name as `command_name`|
        |`-t`|Print only a single word describing the Type of `command_name`|
        |`-p`|Print the Path of `command_name`|
- ### History
    |Command|Description|Example|
    |:---:|:---:|:---:|
    |`history [n]`|Display only the last `n` commands in the history list|`history`, `history 200`|
    |`history -c`|Clear the history list in memory|
    - #### History Expansion
        |Command|Description|Example|
        |:---:|:---:|:---:|
        |`!n`|Executes the `n`th command from the history list|`!35`|
        |`!-n`|Executes the command `n` lines back from the history list|`!-322`|
- ### Clear
    |Command|Description|
    |:---:|:---:|
    |`clear`|Clear the terminal screen|
- ### Exit
    |Command|Description|
    |:---:|:---:|
    |`exit`||
- ### Read
    |Command|Description|
    |:---:|:---:|
    |`read`||
- ### Timeout
    |Command|Description|
    |:---:|:---:|
    |`timeout`||
- ### Sleep
    |Command|Description|
    |:---:|:---:|
    |`sleep <time>`||
- ### Echo
    |Command|Description|
    |:---:|:---:|
    |`echo`||
- ### Printf
    |Command|Description|
    |:---:|:---:|
    |`printf`||
- ### Date
    |Command|Description|
    |:---:|:---:|
    |`date`||
- ### [User Management Commands in Bash](./basic-command-in-bash/user-management-commands-in-bash.md)
- ### [System Administration in Bash](./basic-command-in-bash/system-administration-in-bash.md)
- ### [File and Directory in Bash](./basic-command-in-bash/file-and-directory-in-bash.md)
- ### [Text Processing in Bash](./basic-command-in-bash/text-processing-in-bash.md)
- ### [Disk Management in Bash](./basic-command-in-bash/disk-management-in-bash.md)
- ### [Process Management in Bash](./basic-command-in-bash/process-management-in-bash.md)
- ### [Compress and Extract in Bash](./basic-command-in-bash/compress-and-extract-in-bash.md)
- ### [Networking Command in Bash](./basic-command-in-bash/networking-command-in-bash/networking-command-in-bash.md)

# Advanced Package Tool (APT)
```bash
sudo apt update
sudo apt upgrade
sudo apt install <package-name>
sudo apt install -y <package-name>
sudo apt remove <package-name>
sudo apt purge <package-name>
```

# APT-Get
```bash
sudo apt-get update
sudo apt-get upgrade
sudo apt-get install <package-name>
sudo apt-get remove <package-name>
sudo apt-get purge <package-name>
```

# Shell Script
- ### Shebang
    ```bash
    #!/bin/bash
    ```

# Linux Development Tools
- ### Text Editor
    - #### [Stream Editor (sed)](./linux-development-tools/text-editor/stream-editor.md)
    - #### [Vi IMproved (Vim)](./linux-development-tools/text-editor/vim/vim.md)
    - #### [GNU nano (nano)](./linux-development-tools/text-editor/nano.md)
    - #### Editor MACroS (Emacs)
- ### [Git](/stem/it/it-tools/git/git.md)
- ### [Terminal Multiplexer (tmux)](./linux-development-tools/tmux.md)
- ### [Rclone](./linux-development-tools/rclone.md)
- ### [Fastfetch](./linux-development-tools/fastfetch.md)
- ### [Conda](./linux-development-tools/conda.md)
- ### [Node.js Tools](/stem/it/software-development/back-end/node-js/node-js-tools.md)
- ### [Ani-Cli](./linux-development-tools/ani-cli.md)
