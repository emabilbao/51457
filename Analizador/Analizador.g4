grammar Analizador;

schedule
    : time_field (SPACE time_field)* EOF
    ;

time_field
    : value
    | range
    | step
    | wildcard
    | list
    | predefined
    ;

value
    : NUMBER
    ;

range
    : NUMBER DASH NUMBER
    ;

step
    : (wildcard | range | value) SLASH NUMBER
    ;

wildcard
    : STAR
    ;

list
    : item (COMMA item)*
    ;

item
    : value
    | range
    ;

predefined
    : YEARLY
    | MONTHLY
    | WEEKLY
    | DAILY
    | HOURLY
    | REBOOT
    ;

// TOKENS

YEARLY : '@yearly';
MONTHLY : '@monthly';
WEEKLY : '@weekly';
DAILY : '@daily';
HOURLY : '@hourly';
REBOOT : '@reboot';

STAR : '*';
DASH : '-';
SLASH : '/';
COMMA : ',';

NUMBER : [0-9]+;

SPACE : ' ';

WS : [\t\r\n]+ -> skip;