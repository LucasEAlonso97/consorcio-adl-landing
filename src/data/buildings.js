// Datos ficticios de la demo. Los coeficientes de cada edificio suman 100.
const unit = (floor, door, owner, coef) => ({
  id: `${floor}${door}`,
  floor,
  door,
  label: floor === 'PB' ? `PB ${door}` : `${floor}° ${door}`,
  owner,
  coef
});

export const BUILDINGS = {
  cabildo: {
    name: 'Av. Cabildo 2450',
    neighborhood: 'Belgrano, CABA',
    cuit: '30-71548920-4',
    period: 'Noviembre 2026',
    units: [
      unit('4', 'A', 'Julieta Ríos', 6.5),
      unit('4', 'B', 'Pablo Medina', 5),
      unit('4', 'C', 'Norma Ibáñez', 5),
      unit('4', 'D', 'Esteban Luna', 6.5),
      unit('3', 'A', 'Silvia Correa', 6.5),
      unit('3', 'B', 'Tomás Vega', 5),
      unit('3', 'C', 'Graciela Ponce', 5),
      unit('3', 'D', 'Martín Quiroga', 6.5),
      unit('2', 'A', 'Ana Fernández', 6.5),
      unit('2', 'B', 'Diego Pereyra', 5),
      unit('2', 'C', 'Lucía Herrera', 5),
      unit('2', 'D', 'Oscar Molina', 6.5),
      unit('1', 'A', 'Laura Gómez', 6.5),
      unit('1', 'B', 'Carlos Suárez', 5),
      unit('1', 'C', 'Inés Cabrera', 5),
      unit('1', 'D', 'Raúl Ferreyra', 6.5),
      unit('PB', 'A', 'Roberto Martínez', 4),
      unit('PB', 'B', 'Marta Godoy', 4)
    ],
    expenses: [
      { id: 1, concept: 'Abono de mantenimiento del ascensor', category: 'Ordinaria A', amount: 195000 },
      { id: 2, concept: 'Limpieza de espacios comunes', category: 'Ordinaria A', amount: 260000 },
      { id: 3, concept: 'Seguro integral, cuota 6 de 12', category: 'Ordinaria A', amount: 142000 },
      { id: 4, concept: 'Impermeabilización de terraza', category: 'Extraordinaria', amount: 310000 }
    ],
    tickets: [
      { id: 'REC-104', unitId: '2A', resident: 'Ana Fernández', title: 'Filtración en el cielorraso del baño', status: 'En curso', provider: 'Sanitarios Norte SRL', date: 'hace 2 horas' },
      { id: 'REC-103', unitId: 'PBA', resident: 'Roberto Martínez', title: 'La cerradura del hall no retiene', status: 'Pendiente', provider: null, date: 'ayer, 19:40' },
      { id: 'REC-101', unitId: '1B', resident: 'Carlos Suárez', title: 'Luz de emergencia quemada en el descanso', status: 'Resuelto', provider: 'ElectroGBA Matriculados', date: '14 de noviembre' }
    ],
    dues: [
      { id: 1, spot: 'hall', item: 'Recarga y control de matafuegos', norm: 'Ley 2231 / IRAM 3517', daysLeft: 12 },
      { id: 2, spot: 'tank', item: 'Limpieza y desinfección de tanques', norm: 'Ord. 45.593', daysLeft: 30 },
      { id: 3, spot: 'lift', item: 'Conservación mensual de ascensores', norm: 'Ley 161', daysLeft: 51 },
      { id: 4, spot: 'shell', item: 'Renovación del seguro integral', norm: 'Art. 2067 CCyC', daysLeft: 94 }
    ]
  },
  echeverria: {
    name: 'Echeverría 1820',
    neighborhood: 'Belgrano, CABA',
    cuit: '30-71892341-9',
    period: 'Noviembre 2026',
    units: [
      unit('6', 'A', 'Hernán Acosta', 11),
      unit('6', 'B', 'Camila Duarte', 9),
      unit('5', 'A', 'Jorge Navarro', 9),
      unit('5', 'B', 'Elena Paz', 7),
      unit('4', 'A', 'Federico Sala', 9),
      unit('4', 'B', 'Rosa Maidana', 7),
      unit('3', 'A', 'Valeria Sosa', 9),
      unit('3', 'B', 'Nicolás Bravo', 7),
      unit('2', 'A', 'Mariano Benítez', 9),
      unit('2', 'B', 'Alicia Roca', 7),
      unit('1', 'A', 'Patricia Roldán', 9),
      unit('1', 'B', 'Gustavo Leiva', 7)
    ],
    expenses: [
      { id: 11, concept: 'Limpieza semanal y vereda', category: 'Ordinaria A', amount: 185000 },
      { id: 12, concept: 'Mantenimiento de la bomba de agua', category: 'Ordinaria A', amount: 98000 },
      { id: 13, concept: 'Electricidad de espacios comunes', category: 'Ordinaria A', amount: 74500 }
    ],
    tickets: [
      { id: 'REC-102', unitId: '5B', resident: 'Elena Paz', title: 'Baja presión de agua por la mañana', status: 'En curso', provider: 'Sanitarios Norte SRL', date: 'hace 3 días' },
      { id: 'REC-099', unitId: '1A', resident: 'Patricia Roldán', title: 'El portero eléctrico no suena', status: 'Pendiente', provider: null, date: 'hace 4 días' }
    ],
    dues: [
      { id: 5, spot: 'lift', item: 'Conservación mensual de ascensores', norm: 'Ley 161', daysLeft: 9 },
      { id: 6, spot: 'hall', item: 'Recarga y control de matafuegos', norm: 'Ley 2231 / IRAM 3517', daysLeft: 63 },
      { id: 7, spot: 'tank', item: 'Limpieza y desinfección de tanques', norm: 'Ord. 45.593', daysLeft: 110 }
    ]
  }
};
