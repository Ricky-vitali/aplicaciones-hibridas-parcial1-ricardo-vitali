import 'dotenv/config';
import { connectDB } from './db/mongo.js';

async function seed() {
  const db = await connectDB();

  await db.collection('studios').deleteMany({});
  await db.collection('games').deleteMany({});

  const { insertedIds } = await db.collection('studios').insertMany([
    {
      name: 'Valve Corporation',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Valve_logo.svg',
      description: 'Estudio y plataforma de distribución digital líder en la industria. Creadores de Half-Life, Portal y la plataforma Steam.',
    },
    {
      name: 'FromSoftware',
      photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fromsoftware_logo.svg',
      description: 'Estudio japonés reconocido mundialmente por crear el género Soulslike. Responsables de Dark Souls, Bloodborne y Elden Ring.',
    },
    {
      name: 'CD Projekt Red',
      photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cdprojectred-logo.svg',
      description: 'Desarrolladora polaca aclamada por crear RPGs de mundo abierto de enorme profundidad narrativa, como The Witcher y Cyberpunk 2077.',
    },
    {
      name: 'Capcom',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Capcom_logo.svg',
      description: 'Icónico estudio japonés con más de 40 años de historia. Creadores de Resident Evil, Devil May Cry, Monster Hunter y Street Fighter.',
    },
    {
      name: 'Nintendo',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Nintendo.svg',
      description: 'Legendaria compañía japonesa creadora de franquicias como Mario, The Legend of Zelda, Pokémon y Metroid.',
    },
    {
      name: 'Team Cherry',
      photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Team_Cherry_Logo.png',
      description: 'Pequeño estudio indie australiano. Creadores del aclamado metroidvania Hollow Knight.',
    },
  ]);

  await db.collection('games').insertMany([
    // ── Acción ──────────────────────────────────────────────
    {
      name:        'Half-Life 2',
      description: 'El Ciudadano Freeman regresa para liderar la resistencia humana contra el Combine en un mundo ocupado. Un shooter que redefinió el género con física avanzada, narrativa ambiental y una IA revolucionaria para su época.',
      link:        'https://store.steampowered.com/app/220/HalfLife_2/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/220/header.jpg',
      platforms:   ['PC'],
      genres:      ['Acción', 'Shooter', 'Ciencia Ficción'],
      section:     'action',
      studioId:    insertedIds[0],
    },
    {
      name:        'Dark Souls III',
      description: 'La tercera entrega de la saga Soulslike de FromSoftware. Un mundo oscuro y en decadencia donde cada batalla exige precisión y paciencia. Combate desafiante, jefes memorables y una lore profunda narrada a través del entorno.',
      link:        'https://store.steampowered.com/app/374320/DARK_SOULS_III/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg',
      platforms:   ['PC', 'PlayStation 4', 'Xbox One'],
      genres:      ['Acción', 'RPG', 'Soulslike'],
      section:     'action',
      studioId:    insertedIds[1],
    },
    // ── RPG ─────────────────────────────────────────────────
    {
      name:        'Elden Ring',
      description: 'La obra maestra de FromSoftware creada junto a George R.R. Martin. Un vasto mundo abierto lleno de maravillas y terrores, donde cada rincón esconde una historia y el desafío de enfrentarte a los semidioses caídos.',
      link:        'https://store.steampowered.com/app/1245620/ELDEN_RING/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg',
      platforms:   ['PC', 'PlayStation 5', 'Xbox Series X'],
      genres:      ['RPG', 'Acción', 'Mundo Abierto'],
      section:     'rpg',
      studioId:    insertedIds[1],
    },
    {
      name:        'The Witcher 3: Wild Hunt',
      description: 'La épica conclusión de las aventuras de Geralt de Rivia. Un RPG de mundo abierto con una narrativa excepcional, más de 100 horas de contenido y decisiones morales que moldean el destino de personas y naciones enteras.',
      link:        'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg',
      platforms:   ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch'],
      genres:      ['RPG', 'Mundo Abierto', 'Fantasía'],
      section:     'rpg',
      studioId:    insertedIds[2],
    },
    // ── Estrategia ──────────────────────────────────────────
    {
      name:        'Sid Meier\'s Civilization VI',
      description: 'Liderá una civilización desde la Edad Antigua hasta la era espacial. Construí ciudades, investigá tecnologías, negociá con líderes históricos y alcanzá la victoria por múltiples caminos en el referente del género 4X.',
      link:        'https://store.steampowered.com/app/289070/Sid_Meiers_Civilization_VI/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/289070/header.jpg',
      platforms:   ['PC', 'PlayStation 4', 'Xbox One', 'Nintendo Switch'],
      genres:      ['Estrategia', '4X', 'Por Turnos'],
      section:     'strategy',
      studioId:    insertedIds[4],
    },
    {
      name:        'XCOM 2',
      description: 'La Tierra cayó en manos de los alienígenas hace veinte años. Comandá la resistencia XCOM en misiones tácticas de sigilo y combate por turnos. Cada decisión importa y cada soldado perdido es irreemplazable.',
      link:        'https://store.steampowered.com/app/268500/XCOM_2/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/268500/header.jpg',
      platforms:   ['PC', 'PlayStation 4', 'Xbox One'],
      genres:      ['Estrategia', 'Táctico', 'Por Turnos', 'Ciencia Ficción'],
      section:     'strategy',
      studioId:    insertedIds[4],
    },
    // ── Indie ────────────────────────────────────────────────
    {
      name:        'Hollow Knight',
      description: 'Un metroidvania de arte artesanal ambientado en el reino subterráneo de Hallownest. Un pequeño caballero explora laberintos plagados de insectos caídos en busca de una oscuridad ancestral que amenaza con consumirlo todo.',
      link:        'https://store.steampowered.com/app/367520/Hollow_Knight/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg',
      platforms:   ['PC', 'PlayStation 4', 'Xbox One', 'Nintendo Switch'],
      genres:      ['Indie', 'Metroidvania', 'Plataformas', 'Acción'],
      section:     'indie',
      studioId:    insertedIds[5],
    },
    {
      name:        'Portal 2',
      description: 'La secuela del revolucionario juego de puzzles de Valve. Junto a la IA GLaDOS y el carismático Wheatley, resolvé ingeniosos acertijos con la pistola de portales en una campaña repleta de humor negro y narrativa brillante.',
      link:        'https://store.steampowered.com/app/620/Portal_2/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg',
      platforms:   ['PC'],
      genres:      ['Puzzle', 'Indie', 'Ciencia Ficción'],
      section:     'indie',
      studioId:    insertedIds[0],
    },
    // ── Terror ──────────────────────────────────────────────
    {
      name:        'Resident Evil 2',
      description: 'La reimaginación del clásico survival horror de Capcom. Leon S. Kennedy y Claire Redfield intentan escapar de Raccoon City devastada por el virus-T, perseguidos sin descanso por el implacable Tyrant conocido como Mr. X.',
      link:        'https://store.steampowered.com/app/883710/Resident_Evil_2/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/883710/header.jpg',
      platforms:   ['PC', 'PlayStation 4', 'Xbox One'],
      genres:      ['Terror', 'Survival Horror', 'Acción'],
      section:     'horror',
      studioId:    insertedIds[3],
    },
    {
      name:        'Resident Evil Village',
      description: 'Ethan Winters llega a un enigmático pueblo europeo en busca de su hija raptada. Una obra maestra del horror moderno que combina acción, misterio y atmósfera opresiva, protagonizada por la icónica Lady Dimitrescu.',
      link:        'https://store.steampowered.com/app/1196590/Resident_Evil_Village/',
      img:         'https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg',
      platforms:   ['PC', 'PlayStation 5', 'Xbox Series X'],
      genres:      ['Terror', 'Survival Horror', 'Acción'],
      section:     'horror',
      studioId:    insertedIds[3],
    },
  ]);

  console.log('✔ Seed completo — 6 estudios y 10 juegos insertados.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Error en el seed:', err.message);
  process.exit(1);
});
