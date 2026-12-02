import { Usuario } from "../models/user.model.js"
import { comparePassword, hashPassword } from "../config/hashearPassword.js"
import {generateJWT} from "../config/jwt.js"
import { agendaModel } from "../models/agendar.model.js"

export const register = async (req, res) => {   
    const { email, password, nombre } = req.body

    try {
        const userExist = await Usuario.findOne({
            where: { email }
        })

        if (userExist) {
            // 1. Agrega 'return' para detener la ejecución
            // 2. Usa código 400 o 409 (Conflict) en lugar de 200
            return res.status(400).json({
                success: false,
                message: 'El usuario ya existe'
            })
        }

        const hashearPassword = await hashPassword(password)

        const user = await Usuario.create({
            nombre,
            email,
            password: hashearPassword
        })

        const token = await generateJWT({id: user.id})

        // 201 es el código estándar para "recurso creado"
        return res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            token
        })

    } catch (error) {
        console.error(error) // Útil para ver el error real en consola
        return res.status(500).json({
            success: false,
            message: 'Error al registrar el usuario'
        })
    }
}


export const login = async(req, res) => {
    const {email, password} = req.body

    try {
            const user = await Usuario.findOne({
        where: {email}
    })

    if(!user){
        return res.status(401).json({
            success: false,
            message: 'Email no existe'
        })
    }

    const verificationPassword = await comparePassword(password, user.password)


    if(!verificationPassword){
         return res.status(401).json({
            success: false,
            message: 'Contraseña incorrecta'
        })
    }

    const token = await generateJWT({id: user.id})

    return res.status(200).json({
        success: true,
        message: 'Login exitoso',
        token
    })

    } catch (error) {
        console.log("Error de servidor")
    }  

}



export const Home = async(req, res) => {
    return res.send('Bienvenido al panel de administrador')
}


export const dashboard = async (req, res) => {


    try {
        
    } catch (error) {
        
    }
}

export const citas = async (req, res) => {
    const { nombre, email, telefono, hora, descripcion,  } = req.body

    try {
    if(!nombre || !email || !telefono || !hora || !descripcion){
        return res.status(400).json({
            success: false,
            message: 'Todos los campos son obligatorios'
        })
    }


  const ahora = new Date();

// 1. Fecha y hora juntas en formato local (ej. "01/12/2026, 07:13:00 p. m.")
// const fechaYHora = ahora.toLocaleString("es-PE");

// 2. En formato de 24 horas (ej. "01/12/2026, 19:13:00")
const fechaYHora24 = ahora.toLocaleString("es-PE", { hour12: false });

// console.log("Fecha y hora:", fechaYHora);
console.log("Formato 24h:", fechaYHora24);

        
        const cita = await agendaModel.create({
            nombre,
            email,
            telefono,
            hora: fechaYHora24,
            descripcion,
            status: 'pendiente'
        })

        console.log(cita)

        return res.status(201).json({
            success: true,
            message: 'Cita agendada exitosamente',
            cita
        })

    } catch (error) {

        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Error al agendar la cita'
        })
    }

}


export const obtenerCitas = async(req, res) => {

    const citas = await agendaModel.findAll()
    return res.status(200).json({
        success: true,
        message: 'Citas obtenidas exitosamente',
        citas
    })

}


export const obtenerCitasId = async(req, res) => {
    const {id} = req.params
    const cita = await agendaModel.findByPk(id)
    return res.status(200).json({
        success: true,
        message: 'Cita obtenida exitosamente',
        cita
    })
}


export const editarCitas = async(req, res) => {
    const  {id} = req.params
    console.log(id)

    if(!id){
        return res.status(400).json({
            success: false,
            message: 'No se encontro el id de la cita'
        })
    }

    const cita = await agendaModel.findByPk(id)
    if(!cita){
        return res.status(404).json({
            success: false,
            message: 'No se encontro la cita'
        })
    }

    await cita.update(req.body)
    
    return res.status(200).json({
        success: true,
        message: 'Cita editada exitosamente',
        cita
    })
}