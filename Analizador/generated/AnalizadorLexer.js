// Generated from Analizador.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';


const serializedATN = [4,0,13,97,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,
4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,
12,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,
4,1,4,1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,7,1,7,1,8,1,
8,1,9,1,9,1,10,4,10,85,8,10,11,10,12,10,86,1,11,1,11,1,12,4,12,92,8,12,11,
12,12,12,93,1,12,1,12,0,0,13,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,
10,21,11,23,12,25,13,1,0,2,1,0,48,57,2,0,9,10,13,13,98,0,1,1,0,0,0,0,3,1,
0,0,0,0,5,1,0,0,0,0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,
1,0,0,0,0,17,1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,
1,27,1,0,0,0,3,35,1,0,0,0,5,44,1,0,0,0,7,52,1,0,0,0,9,59,1,0,0,0,11,67,1,
0,0,0,13,75,1,0,0,0,15,77,1,0,0,0,17,79,1,0,0,0,19,81,1,0,0,0,21,84,1,0,
0,0,23,88,1,0,0,0,25,91,1,0,0,0,27,28,5,64,0,0,28,29,5,121,0,0,29,30,5,101,
0,0,30,31,5,97,0,0,31,32,5,114,0,0,32,33,5,108,0,0,33,34,5,121,0,0,34,2,
1,0,0,0,35,36,5,64,0,0,36,37,5,109,0,0,37,38,5,111,0,0,38,39,5,110,0,0,39,
40,5,116,0,0,40,41,5,104,0,0,41,42,5,108,0,0,42,43,5,121,0,0,43,4,1,0,0,
0,44,45,5,64,0,0,45,46,5,119,0,0,46,47,5,101,0,0,47,48,5,101,0,0,48,49,5,
107,0,0,49,50,5,108,0,0,50,51,5,121,0,0,51,6,1,0,0,0,52,53,5,64,0,0,53,54,
5,100,0,0,54,55,5,97,0,0,55,56,5,105,0,0,56,57,5,108,0,0,57,58,5,121,0,0,
58,8,1,0,0,0,59,60,5,64,0,0,60,61,5,104,0,0,61,62,5,111,0,0,62,63,5,117,
0,0,63,64,5,114,0,0,64,65,5,108,0,0,65,66,5,121,0,0,66,10,1,0,0,0,67,68,
5,64,0,0,68,69,5,114,0,0,69,70,5,101,0,0,70,71,5,98,0,0,71,72,5,111,0,0,
72,73,5,111,0,0,73,74,5,116,0,0,74,12,1,0,0,0,75,76,5,42,0,0,76,14,1,0,0,
0,77,78,5,45,0,0,78,16,1,0,0,0,79,80,5,47,0,0,80,18,1,0,0,0,81,82,5,44,0,
0,82,20,1,0,0,0,83,85,7,0,0,0,84,83,1,0,0,0,85,86,1,0,0,0,86,84,1,0,0,0,
86,87,1,0,0,0,87,22,1,0,0,0,88,89,5,32,0,0,89,24,1,0,0,0,90,92,7,1,0,0,91,
90,1,0,0,0,92,93,1,0,0,0,93,91,1,0,0,0,93,94,1,0,0,0,94,95,1,0,0,0,95,96,
6,12,0,0,96,26,1,0,0,0,3,0,86,93,1,6,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

export default class AnalizadorLexer extends antlr4.Lexer {

    static grammarFileName = "Analizador.g4";
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	static modeNames = [ "DEFAULT_MODE" ];
	static literalNames = [ null, "'@yearly'", "'@monthly'", "'@weekly'", "'@daily'", 
                         "'@hourly'", "'@reboot'", "'*'", "'-'", "'/'", 
                         "','", null, "' '" ];
	static symbolicNames = [ null, "YEARLY", "MONTHLY", "WEEKLY", "DAILY", 
                          "HOURLY", "REBOOT", "STAR", "DASH", "SLASH", "COMMA", 
                          "NUMBER", "SPACE", "WS" ];
	static ruleNames = [ "YEARLY", "MONTHLY", "WEEKLY", "DAILY", "HOURLY", 
                      "REBOOT", "STAR", "DASH", "SLASH", "COMMA", "NUMBER", 
                      "SPACE", "WS" ];

    constructor(input) {
        super(input)
        this._interp = new antlr4.atn.LexerATNSimulator(this, atn, decisionsToDFA, new antlr4.atn.PredictionContextCache());
    }
}

AnalizadorLexer.EOF = antlr4.Token.EOF;
AnalizadorLexer.YEARLY = 1;
AnalizadorLexer.MONTHLY = 2;
AnalizadorLexer.WEEKLY = 3;
AnalizadorLexer.DAILY = 4;
AnalizadorLexer.HOURLY = 5;
AnalizadorLexer.REBOOT = 6;
AnalizadorLexer.STAR = 7;
AnalizadorLexer.DASH = 8;
AnalizadorLexer.SLASH = 9;
AnalizadorLexer.COMMA = 10;
AnalizadorLexer.NUMBER = 11;
AnalizadorLexer.SPACE = 12;
AnalizadorLexer.WS = 13;



