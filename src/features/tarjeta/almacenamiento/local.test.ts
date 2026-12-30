import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  borrarTodo,
  CLAVES,
  guardarFoto,
  guardarLogo,
  leerLogo,
  borrarLogo,
  guardarTarjeta,
  leerFoto,
  leerTarjeta,
  leerTarjetaDetallado,
  VERSION_ALMACEN,
} from '@/features/tarjeta/almacenamiento/local'

/** Doble minimo de `Storage`. No se usa jsdom: lo que se prueba es el manejo del fallo, no el DOM. */
function almacenFalso(inicial: Record<string, string> = {}) {
  const datos = new Map(Object.entries(inicial))
  return {
    getItem: (k: string) => datos.get(k) ?? null,
    setItem: (k: string, v: string) => void datos.set(k, v),
    removeItem: (k: string) => void datos.delete(k),
    clear: () => datos.clear(),
    key: (i: number) => [...datos.keys()][i] ?? null,
    get length() {
      return datos.size
    },
    _datos: datos,
  }
}

function instalar(almacen: unknown) {
  Object.defineProperty(globalThis, 'localStorage', {
    value: almacen,
    configurable: true,
    writable: true,
  })
}

afterEach(() => {
  // @ts-expect-error se quita el doble entre pruebas
  delete globalThis.localStorage
  vi.restoreAllMocks()
})

describe('almacenamiento local (unidad 1d)', () => {
  it('guarda y vuelve a leer la misma tarjeta', () => {
    instalar(almacenFalso())
    expect(guardarTarjeta({ n: 'Daniel', co: 'j@example.com' })).toBe(true)
    expect(leerTarjeta()).toEqual({ n: 'Daniel', co: 'j@example.com' })
  })

  it('sin nada guardado devuelve borrador vacio, no lanza', () => {
    instalar(almacenFalso())
    expect(leerTarjeta()).toEqual({})
    expect(leerTarjetaDetallado().motivo).toBe('sin-datos')
  })

  it('con JSON corrupto devuelve borrador vacio en vez de tumbar la app', () => {
    instalar(almacenFalso({ [CLAVES.tarjeta]: '{esto no es json' }))
    expect(leerTarjeta()).toEqual({})
    expect(leerTarjetaDetallado().motivo).toBe('json-invalido')
  })

  it('con una version vieja descarta el dato en vez de adivinar su forma', () => {
    instalar(almacenFalso({ [CLAVES.tarjeta]: JSON.stringify({ v: 0, d: { n: 'Daniel' } }) }))
    expect(leerTarjeta()).toEqual({})
    expect(leerTarjetaDetallado().motivo).toBe('version-desconocida')
  })

  it('con datos que ya no cumplen el contrato devuelve borrador vacio', () => {
    const guardado = JSON.stringify({ v: VERSION_ALMACEN, d: { n: 'Daniel', campoQueYaNoExiste: 1 } })
    instalar(almacenFalso({ [CLAVES.tarjeta]: guardado }))
    expect(leerTarjeta()).toEqual({})
    expect(leerTarjetaDetallado().motivo).toBe('datos-invalidos')
  })

  it('si localStorage LANZA al leer, la app sigue de pie', () => {
    instalar({
      getItem: () => {
        throw new Error('SecurityError: almacenamiento bloqueado')
      },
      setItem: () => {},
      removeItem: () => {},
    })
    expect(() => leerTarjeta()).not.toThrow()
    expect(leerTarjeta()).toEqual({})
    expect(leerTarjetaDetallado().motivo).toBe('almacen-no-disponible')
  })

  it('si localStorage LANZA al escribir, devuelve false para poder avisar', () => {
    instalar({
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
      removeItem: () => {},
    })
    expect(guardarTarjeta({ n: 'Daniel' })).toBe(false)
  })

  it('sin localStorage (SSR, modo privado extremo) no lanza y no guarda', () => {
    instalar(undefined)
    expect(leerTarjeta()).toEqual({})
    expect(guardarTarjeta({ n: 'Daniel' })).toBe(false)
    expect(borrarTodo()).toBe(false)
  })

  it('no guarda un borrador con una clave desconocida', () => {
    instalar(almacenFalso())
    // @ts-expect-error se prueba justo el caso que el tipo prohibe
    expect(guardarTarjeta({ n: 'Daniel', colada: 1 })).toBe(false)
  })

  it('un borrador con tipos manipulados no lanza al guardar', () => {
    instalar(almacenFalso())
    // @ts-expect-error se prueba justo el dato que un llamador JavaScript podria entregar
    expect(guardarTarjeta({ n: 'Daniel', w: 7 })).toBe(false)
    // @ts-expect-error se prueba justo el dato que un llamador JavaScript podria entregar
    expect(guardarTarjeta({ n: 'Daniel', l: 'no es una lista' })).toBe(false)
  })

  it('la foto vive en su propia clave, aparte de la tarjeta', () => {
    const almacen = almacenFalso()
    instalar(almacen)
    guardarTarjeta({ n: 'Daniel' })
    guardarFoto({ dataUrl: 'data:image/jpeg;base64,AAAA' })
    expect(leerFoto()).toEqual({ dataUrl: 'data:image/jpeg;base64,AAAA' })
    expect(almacen._datos.get(CLAVES.tarjeta)).not.toContain('data:image/jpeg')
  })

  it('borrar deja las claves SIN RASTRO, no en blanco', () => {
    const almacen = almacenFalso()
    instalar(almacen)
    guardarTarjeta({ n: 'Daniel' })
    guardarFoto({ dataUrl: 'data:image/jpeg;base64,AAAA' })
    guardarLogo({ dataUrl: 'data:image/png;base64,AAAA' })
    almacen.setItem('tarjetica:ping:card_created', '1')
    expect(borrarTodo()).toBe(true)
    expect(almacen.getItem(CLAVES.tarjeta)).toBeNull()
    expect(almacen.getItem(CLAVES.foto)).toBeNull()
    expect(almacen.length).toBe(0)
    expect(leerTarjeta()).toEqual({})
    expect(leerFoto()).toBeNull()
    expect(leerLogo()).toBeNull()
  })

  it('el logo se valida y se borra sin tocar foto ni tarjeta', () => {
    instalar(almacenFalso())
    guardarTarjeta({ n: 'Daniel' })
    guardarFoto({ dataUrl: 'data:image/jpeg;base64,AAAA' })
    expect(guardarLogo({ dataUrl: 'https://example.com/logo.png' })).toBe(false)
    expect(guardarLogo({ dataUrl: 'data:image/png;base64,AAAA' })).toBe(true)
    expect(leerLogo()?.dataUrl).toBe('data:image/png;base64,AAAA')
    expect(borrarLogo()).toBe(true)
    expect(leerLogo()).toBeNull()
    expect(leerFoto()).not.toBeNull()
    expect(leerTarjeta().n).toBe('Daniel')
  })
})

describe('la web sin https no apaga el guardado (2026-09-11)', () => {
  it('guarda una tarjeta con la web escrita como midominio.com, ya completada', () => {
    instalar(almacenFalso())
    // Antes, esto devolvia `false`: el guardado automatico dejaba de guardar en silencio y todo lo
    // escrito despues de la web se perdia al recargar. Lo destapo el reporte de Johann.
    expect(guardarTarjeta({ n: 'Johann', w: 'johannvalderrama.com' })).toBe(true)
    expect(leerTarjeta()).toEqual({ n: 'Johann', w: 'https://johannvalderrama.com' })
  })

  it('una tarjeta vieja guardada con la web sin https se recupera, no se tira entera', () => {
    instalar(
      almacenFalso({
        'tarjetica.tarjeta': JSON.stringify({ v: 1, d: { n: 'Johann', w: 'johannvalderrama.com' } }),
      }),
    )
    expect(leerTarjeta()).toEqual({ n: 'Johann', w: 'https://johannvalderrama.com' })
  })
})

describe('el borrador a medio escribir se guarda igual (2026-09-11, opcion A)', () => {
  it('un correo sin terminar se guarda tal cual, no apaga el guardado', () => {
    instalar(almacenFalso())
    expect(guardarTarjeta({ n: 'Johann', co: 'johann@' })).toBe(true)
    expect(leerTarjeta()).toEqual({ n: 'Johann', co: 'johann@' })
  })

  it('una fila de enlace recien agregada y vacia tampoco apaga el guardado', () => {
    // Otra perdida silenciosa, encontrada al escribir esta opcion: pulsar "Agregar enlace" y no
    // llenarlo todavia hacia fallar la validacion estricta y dejaba de guardar todo lo demas.
    instalar(almacenFalso())
    expect(guardarTarjeta({ n: 'Johann', l: [{ u: '', e: '' }] })).toBe(true)
  })

  it('lo permisivo es el FORMATO, no la forma: la basura se sigue rechazando al leer', () => {
    // El espejo que importa. Si la regla permisiva aceptara cualquier cosa, un dato manipulado a
    // mano en el almacenamiento entraria al editor.
    for (const basura of [
      { n: 123 },
      { n: 'X', clave_rara: 'y' },
      { t: 'no es una lista' },
      // Estos tres casos entraban a `normalizarDirecciones` antes de validar y lanzaban TypeError.
      { w: 7 },
      { l: 'no es una lista' },
      { l: [{ u: 7, e: 'Portafolio' }] },
    ]) {
      instalar(almacenFalso({ 'tarjetica.tarjeta': JSON.stringify({ v: 1, d: basura }) }))
      expect(() => leerTarjeta(), JSON.stringify(basura)).not.toThrow()
      expect(leerTarjeta(), JSON.stringify(basura)).toEqual({})
      expect(leerTarjetaDetallado().motivo, JSON.stringify(basura)).toBe('datos-invalidos')
    }
  })
})

