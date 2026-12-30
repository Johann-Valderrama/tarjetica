'use client'

import { useEffect } from 'react'
import { ping } from '@/features/metricas/ping'
import { CLAVE_CONTEO } from '@/features/tarjeta/almacenamiento/local'

/**
 * `card_created` (unidad 7c). Solo se monta en el editor.
 *
 * **Se dispara la PRIMERA vez que la tarjeta llega a ser exportable en este dispositivo, no en cada
 * tecla.** El autosave corre en cada letra; un ping ahi contaria pulsaciones y no tarjetas, y ese
 * numero no habilitaria ninguna decision.
 *
 * La marca vive en `localStorage`, asi que lo que de verdad se cuenta son **dispositivos que
 * llegaron a tener una tarjeta**, no tarjetas. La diferencia importa al leer el numero y por eso se
 * dice aqui: quien edite la suya diez veces cuenta una, y quien borre los datos del sitio y empiece
 * de nuevo cuenta dos. Es el limite que impone no tener servidor; contarlo de otro modo exigiria
 * identificar a la persona, que es justo lo que el producto promete no hacer.
 *
 * "Borrar mis datos de este dispositivo" tambien borra la marca (2026-12-30). Antes se conservaba para
 * no inflar el conteo en un equipo compartido, pero la promesa de no dejar rastro pesa mas que el numero.
 */

export function PingDeTarjetaCreada({ listo }: { listo: boolean }) {
  useEffect(() => {
    if (!listo) return
    try {
      if (window.localStorage.getItem(CLAVE_CONTEO)) return
      window.localStorage.setItem(CLAVE_CONTEO, '1')
    } catch {
      // Almacenamiento bloqueado (modo privado, cuota llena). Sin marca no se puede evitar el
      // doble conteo, asi que no se pingea: un numero inflado miente peor que uno que falta.
      return
    }
    ping('card_created')
  }, [listo])

  return null
}
