# Declare and Define the Struct
```c 
// struct struct_name
struct Data{
    // member_type member_name;
    int num;
    char str[10];
};
```
- ### Pointer Member
    ```c
    struct Data{
        int num;
        char str[10];
        int *ptr; // pointer member
    };

    int a = 35;
    struct Data x = {10, "abc", &a}; // x.ptr = &a
    ```

# Declare Variables and Arrays of Struct
- ### Struct Variable：declare variable of struct
    ```c
    // struct struct_name variable_name
    struct Data x;
    
    // struct struct_name variable_name = {member_value, ...};
    struct Data y = {10, "abc"}; // Must follow the order
    
    // struct struct_name variable_name = {.member_name = member_value, ...}
    struct Data z = {.str = "abc", .num = 10}; // Does not need to follow the order
    ```
- ### Struct Array：declare array of struct
    ```c
    struct Data a[2];
    
    struct Data b[2] = {
        {10, "abc"},
        {20, "edf"}
    };
    
    struct Data c[2] = {
        {.num = 10, .str = "abc"},
        {.str = "edf", .num = 20}
    };
    ```
- ### Structure Pointer：declare pointer to the struct
    ```c
    struct Data *p;
    
    // Structure pointer pointing to a struct variable
    struct Data x = {10, "abc"};
    struct Data *p1 = &x; // p1 = &x

    // Structure pointer pointing to a struct array
    struct Data a[2] = {
        {10, "abc"},
        {20, "edf"}
    };
    struct Data *p2 = a; // p2 = a = &a[0]
    ```

