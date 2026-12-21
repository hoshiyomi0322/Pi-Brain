# Language
- ### [High-Level Programming Language](/stem/it/coding/programming-language/programming-language.md)
- ### Low-level Programing Language
    - ### [Assembly Language](/stem/it/computer-science/computer-organization-and-architecture/isa/isa.md#assembly-language)
    - ### [Machine Language](/stem/it/computer-science/computer-organization-and-architecture/isa/isa.md#machine-language)
- ### Intermediate Language
    - #### Register Transfer Language (RTL)

# Code
- ### Source code
    - #### [High-Level Programming Language](#high-level-programming-language)
    - #### [Assembly Language](#assembly-language)
- ### Object code
- ### Executable code
    - #### [Machine Language](#machine-language)

# Compilation
- ### Ahead-Of-Time Compilation (AOT Compilation)
    - #### [High-Level Programming Language](#high-level-programming-language) $\xrightarrow{\text{Preprocessor}}$ Preprocessed [Source code](#source-code) $\xrightarrow{\text{Compiler}}$ [Assembly Language](#assembly-language) $\xrightarrow{\text{Assembler}}$ [Object code](#object-code) $\xrightarrow{\text{Linker}}$ [Executable code](#executable-code) $\to$ [Loader](loader.md)
- ### Just-In-Time Compilation (JIT Compilation)
    - #### [High-Level Programming Language](#high-level-programming-language) $\xrightarrow{\text{Compiler}}$ Bytecode $\xrightarrow{\text{JIT Compiler}}$ [Executable code](#executable-code) (in memory) $\to$ execution

# Translator
- ### Assembler
    - #### [Assembly Language](#assembly-language) $\xrightarrow{\text{Assembler}}$ [Object code](#object-code)
- ### Compiler
    - #### [High-Level Programming Language](#high-level-programming-language) $\xrightarrow{\text{Compiler}}$ [Object code](#object-code)
- ### Interpreter
    - #### executes [Source code](#source-code) without compiling it to [Object code](#object-code)
    - #### example：Python, JavaScript, Ruby

# [Compiler Design](./compiler-design/compiler-design.md)
- ### [Front-end (Analysis)](./compiler-design/compiler-design.md#front-end-analysis)
- ### [Intermediate Code Generation](./compiler-design/intermediate-code-generation.md)
- ### [Back-end (Synthesis)](./compiler-design/compiler-design.md#back-end-synthesis)

# Linker, Loader
- ### [Linker](linker.md)
- ### [Loader](loader.md)

# Executable and Linkable Format (ELF)
- ### [Executable and Linkable Format (ELF)](executable-and-linkable-format.md)
