/*
 * Componente do tabuleiro.
 *
 * Cria uma grade 3 × 3 e renderiza uma casa para cada posição recebida
 * na propriedade board. Encaminha os cliques das casas para a função
 * recebida na propriedade onSquareClick.
 */
import Square from "./Square";

export default function Board(props) {
    return (
        <div className="grid grid-cols-3">
            {
                props.board.map((value, index) => {
                    return (
                        <Square value={value} index={index} key={index} onClick={props.onSquareClick} />
                    )
                })
            }
        </div>

    )
};
