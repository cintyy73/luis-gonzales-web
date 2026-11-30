import type { IconType } from 'react-icons'
import { TbAirConditioning, TbWashMachine } from 'react-icons/tb'

export interface Promo {
  id: string
  /** Rubro corto que va arriba del titulo */
  tag: string
  title: string
  subtitle: string
  icon: IconType
  /** Precio tal cual se muestra (string para controlar el formato) */
  price: string
  pricePrefix: string
  includes: string[]
  /** Letra chica: condiciones de la promo */
  conditions: string
  /** Mensaje precargado de WhatsApp: le permite a Luis saber que el cliente vino de la web */
  whatsappMessage: string
}

// TODO: confirmar con Luis el precio exacto ($320.000 / $250.000) y la vigencia de cada promo.
export const PROMOS: Promo[] = [
  {
    id: 'instalacion-split',
    tag: 'Aire acondicionado',
    title: 'Instalación de aire split',
    subtitle: 'Equipos de hasta 3.000 frigorías',
    icon: TbAirConditioning,
    pricePrefix: 'A',
    price: '$320.000',
    includes: [
      'Equipos de hasta 3.000 frigorías',
      'Kit de caños de 3 metros incluido',
      'Instalación básica en planta baja',
    ],
    conditions: 'Instalación básica en planta baja. Para otros casos, consultá.',
    whatsappMessage:
      'Hola Luis, vi en la web la promo de instalación de aire split hasta 3.000 frigorías. ¿Me pasás más info?',
  },
  {
    id: 'rodamientos-drean',
    tag: 'Lavarropas',
    title: 'Cambio de rodamientos',
    subtitle: 'Lavarropas automático Drean de carga frontal',
    icon: TbWashMachine,
    pricePrefix: 'A solo',
    price: '$250.000',
    includes: [
      'Lavarropas automáticos línea Drean',
      'Modelos de carga frontal',
      'Atención en tu domicilio',
    ],
    conditions: 'Válido para lavarropas automáticos Drean de carga frontal.',
    whatsappMessage:
      'Hola Luis, vi en la web la promo de cambio de rodamientos para lavarropas Drean. ¿Me pasás más info?',
  },
]
