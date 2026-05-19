// Generated from c://Users//Mariana//OneDrive - docentes.frm.utn.edu.ar//SSL//2025//ANTLR4//antlr-Analizador-project//Analizador.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link AnalizadorParser}.
 */
public interface AnalizadorListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#prog}.
	 * @param ctx the parse tree
	 */
	void enterProg(AnalizadorParser.ProgContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#prog}.
	 * @param ctx the parse tree
	 */
	void exitProg(AnalizadorParser.ProgContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#stat}.
	 * @param ctx the parse tree
	 */
	void enterStat(AnalizadorParser.StatContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#stat}.
	 * @param ctx the parse tree
	 */
	void exitStat(AnalizadorParser.StatContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#expr}.
	 * @param ctx the parse tree
	 */
	void enterExpr(AnalizadorParser.ExprContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#expr}.
	 * @param ctx the parse tree
	 */
	void exitExpr(AnalizadorParser.ExprContext ctx);
}