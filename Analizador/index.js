import AnalizadorLexer from "./generated/AnalizadorLexer.js";
import AnalizadorParser from "./generated/AnalizadorParser.js";

import antlr4, {
    CharStreams,
    CommonTokenStream
} from "antlr4";

import fs from "fs";

// ======================================
// Lectura del archivo de entrada
// ======================================

const input = fs.readFileSync(process.argv[2], "utf8");

// ======================================
// Lexer
// ======================================

const inputStream = CharStreams.fromString(input);

const lexer = new AnalizadorLexer(inputStream);

const tokenStream = new CommonTokenStream(lexer);

// Cargar todos los tokens
tokenStream.fill();

// ======================================
// Tabla de Tokens
// ======================================

console.log("\n======================================");
console.log("TABLA DE TOKENS");
console.log("======================================\n");

tokenStream.tokens.forEach(token => {

    // Ignorar EOF
    if (
    token.type !== -1 &&
    lexer.constructor.symbolicNames[token.type] !== "SPACE"
) {

        console.log(
            `Lexema: '${token.text}' -> Token: ${lexer.constructor.symbolicNames[token.type]}`
        );
    }
});

// ======================================
// Parser
// ======================================

const parser = new AnalizadorParser(tokenStream);

// Elimina mensajes internos de ANTLR
parser.removeErrorListeners();

// Regla inicial
const tree = parser.schedule();

// ======================================
// Validación sintáctica
// ======================================

console.log("\n======================================");
console.log("ANÁLISIS SINTÁCTICO");
console.log("======================================\n");

if (parser.syntaxErrorsCount > 0) {

    console.log("La entrada contiene errores sintácticos.");

} else {

    console.log("Entrada válida.");

    // ======================================
    // Árbol Sintáctico
    // ======================================

    console.log("\n======================================");
    console.log("ÁRBOL SINTÁCTICO");
    console.log("======================================\n");

    console.log(
        tree.toStringTree(parser.ruleNames)
    );

    // ======================================
    // Traducción a JavaScript
    // ======================================

    console.log("\n======================================");
    console.log("TRADUCCIÓN A JAVASCRIPT");
    console.log("======================================\n");

    const campos = input.trim().split(" ");

    if (campos.length === 5) {

        const jsCode = `
const tarea = {
    minuto: "${campos[0]}",
    hora: "${campos[1]}",
    diaMes: "${campos[2]}",
    mes: "${campos[3]}",
    diaSemana: "${campos[4]}"
};

console.log("Tarea interpretada:");
console.log(tarea);
`;

        console.log(jsCode);

    } else {

        console.log(
            "No se pudo interpretar correctamente la expresión CRON."
        );
    }
}