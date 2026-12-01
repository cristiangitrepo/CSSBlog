"use strict";

/**
 * OPERACIONES BÁSICAS
 */

export function sumar(a, b) {
    return a + b;
}

export function restar(a, b) {
    return a - b;
}

export function multiplicar(a, b) {
    return a * b;
}

export function dividir(a, b) {
    return a / b;
}

/**
 * POTENCIAS Y RAÍCES
 */

export function potencia(base, exponente) {
    return base ** exponente;
}

export function raizCuadrada(numero) {
    return Math.sqrt(numero);
}

export function raizCubica(numero) {
    return Math.cbrt(numero);
}

/**
 * TRIGONOMETRÍA
 */

export function seno(radianes) {
    return Math.sin(radianes);
}

export function coseno(radianes) {
    return Math.cos(radianes);
}

export function tangente(radianes) {
    return Math.tan(radianes);
}

/**
 * LOGARITMOS
 */

export function logaritmoNatural(numero) {
    return Math.log(numero);
}

export function logaritmoBase10(numero) {
    return Math.log10(numero);
}

export function calcularAreaCirculo(radio) { 
    // let potencia = potencia(radio, 2);
    // let mult = multiplicar(Math.PI, potencia);
    // return mult;
    return Math.PI * (radio ** 2);
}

export function calcularLongitudCirculo(radio) { 
    return 2 * Math.PI * radio;
}

export function calcularTeoremaPitagoras(c1,c2) { 
    let cat1 = potencia(c1, 2);
    let cat2 = potencia(c2, 2);
    let suma = cat1 + cat2;
    return raizCuadrada(suma);
}

export function calcularInteresComupuesto(r, t, elevado) {
    let suma = sumar(1, r);
    let pot = potencia(suma, t);
    let res = multiplicar(pot, elevado);
    // let interes = capital * (1 + r) ** elevado;
    return res;
}

export function pedirNombre(nombre, apellidos) {
    let nombreC = `${nombre.trim().charAt(0).toUpperCase() + "."}`;
    let apellidosC = `${apellidos.trim().charAt(0).toUpperCase() + "."}`;
    let username = nombre.trim().charAt(0).toLowerCase() + apellidos.trim().toLowerCase().replaceAll(" ", "");
    return `${nombreC} ${apellidosC} (${username}) - (${username.length})`;
}

/**
 * CONSTANTES
 */

export const PI = Math.PI;
export const E = Math.E;



       