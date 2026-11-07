//2
db.restaurantes.insertMany([
  {
    _id: 26,
    nombre: "Sabores del Puerto",
    menu: [
      { nombre: "Risotto de mariscos", precio: 18500, descripcion: "Arroz cremoso con mariscos frescos.", categoria: "plato principal", observacion: "Contiene mariscos." },
      { nombre: "Flan de coco", precio: 5200, descripcion: "Flan casero con coco rallado.", categoria: "postre", observacion: "Preparación casera." },
      { nombre: "Limonada de frutos rojos", precio: 3800, descripcion: "Limonada natural con frutos rojos.", categoria: "bebida", observacion: "Sin alcohol." }
    ],
    informacion: {
      direccion: "Av. del Libertador 2350, Olivos",
      telefono: "+54-911-45678901",
      horarios: { apertura: "11:00", cierre: "23:00" },
      metodosDePago: ["Efectivo", "Tarjeta de crédito", "Pago con QR"]
    },
    serviciosAdicionales: ["catering", "estacionamiento", "pago con QR", "opciones sin TACC"],
    promociones: [
      { nombre: "Noche de mariscos", motivo: "Descuento en platos de mariscos.", porcentaje: 20, fechaInicio: ISODate("2026-11-10"), fechaFin: ISODate("2026-11-25") }
    ],
    resenias: [251],
    eventosEspeciales: [
      { nombre: "Degustaciones", descripcion: "Degustación de diferentes preparaciones de mariscos.", fecha: ISODate("2026-11-18"), horario: "20:00", reserva: true }
    ]
  },
  {
    _id: 27,
    nombre: "Raíces Vegetarianas",
    menu: [
      { nombre: "Hamburguesa de quinoa", precio: 12500, descripcion: "Hamburguesa artesanal de quinoa con vegetales frescos.", categoria: "plato principal", observacion: "100% vegetariana." },
      { nombre: "Cheesecake de frutos rojos", precio: 5800, descripcion: "Tarta de queso con salsa de frutos rojos.", categoria: "postre", observacion: "Preparación casera." },
      { nombre: "Jugo natural de naranja", precio: 3200, descripcion: "Jugo exprimido de naranja.", categoria: "bebida", observacion: "Sin azúcar agregada." }
    ],
    informacion: {
      direccion: "Italia 1250, Martínez",
      telefono: "+54-911-56789012",
      horarios: { apertura: "10:00", cierre: "22:00" },
      metodosDePago: ["Efectivo", "Transferencia", "Tarjeta de débito"]
    },
    serviciosAdicionales: ["opciones veganas", "opciones vegetarianas", "espacio para eventos privados", "pago con tarjeta"],
    promociones: [
      { nombre: "Almuerzo saludable", motivo: "Descuento en platos vegetarianos al mediodía.", porcentaje: 15, fechaInicio: ISODate("2026-11-12"), fechaFin: ISODate("2026-11-30") }
    ],
    resenias: [252],
    eventosEspeciales: [
      { nombre: "Clases de cocina", descripcion: "Clase práctica de cocina vegetariana con ingredientes de estación.", fecha: ISODate("2026-11-22"), horario: "17:00", reserva: true },
      { nombre: "Happy hour", descripcion: "Promociones en bebidas naturales y aperitivos.", fecha: ISODate("2026-12-05"), horario: "19:00", reserva: false }
    ]
  },
  {
    _id: 28,
    nombre: "Fuego del Norte",
    menu: [
      { nombre: "Costillas a la barbacoa", precio: 19800, descripcion: "Costillas cocinadas lentamente con salsa barbacoa.", categoria: "plato principal", observacion: "Acompañadas con papas rústicas." },
      { nombre: "Volcán de chocolate", precio: 6200, descripcion: "Bizcocho tibio con centro de chocolate fundido.", categoria: "postre", observacion: "Servido caliente." },
      { nombre: "Limonada clásica", precio: 3000, descripcion: "Limonada fresca preparada en el momento.", categoria: "bebida", observacion: "Sin alcohol." }
    ],
    informacion: {
      direccion: "Av. Maipú 1780, Florida",
      telefono: "+54-911-67890123",
      horarios: { apertura: "12:00", cierre: "00:00" },
      metodosDePago: ["Efectivo", "Tarjeta de crédito", "Tarjeta de débito", "Pago con QR"]
    },
    serviciosAdicionales: ["shows en vivo", "estacionamiento", "catering", "pago con tarjeta"],
    promociones: [
      { nombre: "Parrilla para dos", motivo: "Descuento en combos de parrilla para compartir.", porcentaje: 25, fechaInicio: ISODate("2026-11-15"), fechaFin: ISODate("2026-11-29") }
    ],
    resenias: [253],
    eventosEspeciales: [
      { nombre: "Música en vivo", descripcion: "Presentación de música folclórica en vivo.", fecha: ISODate("2026-11-21"), horario: "21:00", reserva: false }
    ]
  }
])

db.resenias.insertMany([
  {
    _id: 251,
    comentarios: "Excelente experiencia. Los mariscos estaban frescos y la atención fue muy buena.",
    mail: "cliente251@ejemplo.com",
    calificacion: 5
  },
  {
    _id: 252,
    comentarios: "Muy buena variedad de opciones vegetarianas. El ambiente es tranquilo y agradable.",
    mail: "cliente252@ejemplo.com",
    calificacion: 5
  },
  {
    _id: 253,
    comentarios: "La carne estaba muy bien preparada. Buena atención y porciones abundantes.",
    mail: "cliente253@ejemplo.com",
    calificacion: 4
  }
])

//3
db.restaurantes.insertMany({},
    {
        $set:{
           ultima_actualizacion:"2026-11-7"
        }
    }
)
db.resenias.insertMany({},
{
    $set:{
       ultima_actualizacion:"2026-11-7"
    }
}
)

//4
db.restaurantes.find(
    {
        "promociones.porcentaje":{
            $eq:10
        }
    }
)

//5
db.restaurantes.aggregate(
    [
        {
            $lookup:{
                from:"resenias",
                localField:"resenias",
                foreignField:"_id",
                as:"resenias"
            }
        },
        {
            $addFields:{
                promedio:{
                    $avg:"$resenias.calificacion"
                }
            }
        },
        {
            $project:{
                _id:0,
                nombre:1,
                promedio:1
            }
        }
    ]
)

//6
db.restaurantes.updateMany(
    {
        $or:[
            {
               serviciosAdicionales:{
                   $eq:"delivery"
               }
            },
            {
               serviciosAdicionales:{
                   $eq:"reservas online"
               }
            }
        ]
    },
    {
        $set:{
            "informacion.horarios.apertura":"11:30"
        }
    }
)

//7
db.restaurantes.find(
    {
        "eventosEspeciales.nombre":"Música en vivo"
    },
    {
        _id:0,
        nombre:1,
        "informacion.direccion":1,
        "informacion.telefono":1
    }
)

//8
db.restaurantes.updateOne(
    {
        _id:11
    },
    {
        $push:{
            promociones:{
                "nombre": "Promo de la casa",
                "motivo": "Beneficio en platos seleccionados de la carta.",
                "porcentaje": 10,
                "fechaInicio": "2026-09-10",
                "fechaFin": "2026-10-10"
            }
        }
    }
)

//9
db.restaurantes.aggregate([
    {
        $unwind:"$promociones"
    },
    {
        $match: {
          "promociones.fechaInicio": { $lte: "2026-11-07" },
          "promociones.fechaFin": { $gte: "2026-11-07" }
        }
    },
    {
        $sort:{
            "promociones.porcentaje":-1
        }
    },
    {
        $limit:1
    },
])

//10
db.restaurantes.aggregate(
    [
        {
            $lookup:{
                from:"resenias",
                localField:"resenias",
                foreignField:"_id",
                as:"resenias"
            }
        },
        {
            $addFields:{
                promedio:{
                    $avg:"$resenias.calificacion"
                }
            }
        },
        {
            $project:{
                _id:0,
                nombre:1,
                promedio:1
            }
        },
        {
            $sort:{
                promedio:-1
            }
        },
        {
            $limit:3
        }
    ]
)


//11
db.restaurantes.find(
    {
        "promociones.motivo":"Descuento para jubilados o estudiantes."
    },
    {
        _id:0
    }
)

//12
db.restaurantes.find(
    {
        $and:{
            serviciosAdicionales:{
                $all:["delivery","reservas online"]
            },
            "promociones.porcentaje":{
                $gt:20
            }
        }
    }
)

//13
db.restaurantes.aggregate([
    {
      $unwind:"$serviciosAdicionales"
    },
    {
        $group:{
            _id:"$serviciosAdicionales",
            cantidad:{
                $sum:1
            }
        }
    },
    {
        $sort:{
            cantidad:-1
        }
    },
    {
        $limit:3
    }
])

//14
db.restaurantes.find(
    {
        promociones:{
            $size:0
        }
    },
    {
        _id:0,
        nombre:1,
        "informacion.direccion":1,
        "informacion.telefono":1
    }
)

//15
db.restaurantes.find(
    {
        $expr:{
            $gt:[
                {$size:"$promociones"},
                2
            ]
        }
    },
    {
        _id:0,
        nombre:1,
        "informacion.direccion":1,
        "informacion.telefono":1
    }
)

//16
db.restaurantes.find(
    {
        "menu.categoria":"sin TACC"
    }
)

//17
db.restaurantes.find(
    {
        "promociones.fechaFin":{
            $lte: new Date().toISOString().split("T")[0]
        }
    },
    {

    }
)

//18
db.restaurantes.aggregate([
  {
    $unwind: "$eventosEspeciales"
  },
  {
    $match: {
      "eventosEspeciales.fecha": {
        $gte: new Date().toISOString().split("T")[0]
      }
    }
  },
  {
    $sort: {
      "eventosEspeciales.fecha": 1
    }
  },
  {
    $group: {
      _id: "$_id",
      restaurante: { $first: "$nombre" },
      eventoProximo: { $first: "$eventosEspeciales" }
    }
  },
  {
    $project: {
      _id: 0,
      restaurante: 1,
      eventoProximo: 1
    }
  }
])

//19
db.restaurantes.deleteMany(
    {
        $or:[
            {
                menu: null
            },
            {
                menu:{
                    $size:0
                }
            }
        ]
    }
)

//20
db.restaurantes.aggregate([
    {
        $unwind:"$menu"
    },
    {
        $sort:{
            "menu.precio":1
        }
    },
    {
        $group:{
            _id:"$_id",
            barato:{$first:"$menu"},
            caro:{$last:"$menu"},
            promedio:{$avg:"$menu.precio"}
        }
    }]
)