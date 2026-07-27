"""
═══════════════════════════════════════════════════════════════
    ° Ink & Silence
Archivo : app.py
Autor   : Nelav
Versión : 1.0
Sesión  : #001

Descripción:
Archivo principal del proyecto.
Inicializa Flask y carga la página principal.

═══════════════════════════════════════════════════════════════
"""

#  ! Importaciones
# ----------------------------------------------------------

from flask import Flask, render_template

# ! Configuración de la aplicación
# !--------------------------------------------------

app = Flask(__name__)

# ! Rutas
# !---------------------------------------------------

@app.route("/")
def home():

    """ Renderiza la página principal."""

    return render_template("index.html")

# ! Inicio de la aplicacion
# !------------------------------------------------

if __name__ == "__main__":
    app.run(
        debug=True, 
        host='0.0.0.0', 
        port=5000
        )