// 1. Declare 3 variables in one statement.
var name = "Muskan", age = 15, course = "Web Development";

// 2. Declare 5 legal & 5 illegal variable names.
// 5 Legal Variable Names:
var myName;
var $name;
var _name;
var name1;
var my1stVariable;

// 5 Illegal Variable Names:
// var 1name; // Cannot start with a number
// var my name; // Cannot have space
// var my-name; // Cannot have hyphen (-)
// var var; // Cannot be a JS keyword
// var @name; // Cannot have special character @

// 3. Display this in your browser
// a) A heading stating "Rules for naming JS variables"
// b) Variable names can only contain ______, ______,
// ______ and ______.
// For example $my_1stVariable
// c) Variables must begin with a ______, ______ or
// ______. For example $name, _name or name
// d) Variable names are case ______
// e) Variable names should not be JS ______

document.write("<h1>Rules for naming JS variables</h1>");
document.write("Variable names can only contain numbers, $ and _. For example: $my_1stVariable <br>");
document.write("Variables must begin with a letter, $ or _. For example: $name, _name or name <br>");
document.write("Variable names are case sensitive <br>");
document.write("Variable names should not be JS keywords");
