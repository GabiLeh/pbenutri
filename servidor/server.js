const express = require("express")
const pacientes = require("../dados.json")

const mostrarPacientes = (req, res) => {
    calcularIMC()
    res.send(pacientes)
}

const novoPaciente = (req, res) => {
    if (req.body) {
        res.send("Paciente registrado")
        pacientes.push(req.body)
    } else {
        res.send("Erro ao cadastrar paciente")
    }
}

const calcularIMC = (req, res) => {
    pacientes.forEach(p => {
        p.imc = (p.peso / (p.altura * p.altura)).toFixed(2)
    })
}

const app = express()
app.use(express.urlencoded({ extended: true }))
const porta = 3000

app.post("/", novoPaciente)
app.get("/", mostrarPacientes)

app.listen(porta, () => {
    console.log(`Paciente: http://127.0.0.1:5500/paciente/`)
    console.log(`Servidor: http://127.0.0.1:${porta}`)
})