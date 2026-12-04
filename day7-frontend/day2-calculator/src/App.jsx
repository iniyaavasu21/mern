import React, { useState } from 'react';

function App() {

    const [display, setDisplay] = useState("0");

    function handleClick(value) {

        if (value === "AC") {
            setDisplay("0");
        }

        else if (value === "DEL") {
            setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
        }

        else if (value === "=") {
            try {
                if (!/^[0-9+\-*/%.() ]+$/.test(display)) {
                    setDisplay("Error");
                    return;
                }

                const result = Function('"use strict"; return (' + display + ')')();

                setDisplay(
                    Number.isFinite(result) ? String(Number(result.toFixed(10))) : "Error"
                );
            } catch {
                setDisplay("Error");
            }
        }

        else if (value === "%") {
            try {
                const result = Function('"use strict"; return (' + display + ')')() / 100;
                setDisplay(String(result));
            } catch {
                setDisplay("Error");
            }
        }

        else {
            if (display === "0" || display === "Error") {
                setDisplay(value);
            } else {
                setDisplay(display + value);
            }
        }
    }

    const buttons = [
        "AC", "DEL", "%", "/",
        "7", "8", "9", "*",
        "4", "5", "6", "-",
        "1", "2", "3", "+",
        "00", "0", ".", "="
    ];

    return (
        <div className="container">

            <div className="calculator">

                <h2>SMART CALCULATOR</h2>

                <div className="display">
                    {display}
                </div>

                <div className="buttons">

                    {buttons.map((btn, index) => (

                        <button
                            key={index}
                            onClick={() => handleClick(btn)}
                            className={
                                btn === "=" ? "equal" :
                                ["AC", "DEL", "%", "/", "*", "-", "+"].includes(btn)
                                ? "operator" : ""
                            }
                        >
                            {btn}
                        </button>

                    ))}

                </div>

                <p className="footer">Designed with React ❤️</p>

            </div>

        </div>
    );
}

export default App;