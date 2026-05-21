import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('senai.db');

const COURSES = [
  // Front-End (3 cursos)
  {
    title: 'React do Zero ao Avançado',
    subtitle: 'Construa aplicações web modernas com React e hooks',
    level: 'Iniciante ao Avançado',
    duration: '80 horas',
    area: 'front-end',
    professor: 'Carlos Eduardo Silva',
    rating: 4.9,
  },
  {
    title: 'Vue.js para Desenvolvedores Web',
    subtitle: 'Framework progressivo para interfaces dinâmicas',
    level: 'Intermediário',
    duration: '60 horas',
    area: 'front-end',
    professor: 'Ana Paula Rodrigues',
    rating: 4.7,
  },
  {
    title: 'HTML5, CSS3 e JavaScript Moderno',
    subtitle: 'Fundamentos essenciais do desenvolvimento web front-end',
    level: 'Iniciante',
    duration: '40 horas',
    area: 'front-end',
    professor: 'Lucas Mendes',
    rating: 4.8,
  },
  // Back-End (3 cursos)
  {
    title: 'Node.js com Express e APIs REST',
    subtitle: 'Desenvolva back-ends escaláveis com JavaScript no servidor',
    level: 'Intermediário',
    duration: '70 horas',
    area: 'back-end',
    professor: 'Roberto Lima',
    rating: 4.9,
  },
  {
    title: 'Python com Django',
    subtitle: 'Framework web completo para desenvolvimento rápido e seguro',
    level: 'Intermediário',
    duration: '80 horas',
    area: 'back-end',
    professor: 'Fernanda Costa',
    rating: 4.6,
  },
  {
    title: 'Java com Spring Boot',
    subtitle: 'Microserviços e APIs RESTful robustas em Java',
    level: 'Avançado',
    duration: '90 horas',
    area: 'back-end',
    professor: 'Marcos Oliveira',
    rating: 4.8,
  },
  // Banco de Dados (3 cursos)
  {
    title: 'SQL Essencial com PostgreSQL',
    subtitle: 'Modelagem, consultas e otimização de bancos relacionais',
    level: 'Iniciante ao Intermediário',
    duration: '50 horas',
    area: 'banco-de-dados',
    professor: 'Juliana Ferreira',
    rating: 4.7,
  },
  {
    title: 'MongoDB para Aplicações NoSQL',
    subtitle: 'Bancos de dados orientados a documentos na prática',
    level: 'Intermediário',
    duration: '45 horas',
    area: 'banco-de-dados',
    professor: 'Pedro Alves',
    rating: 4.5,
  },
  {
    title: 'MySQL Avançado e Performance',
    subtitle: 'Tuning, índices, procedures e triggers em MySQL',
    level: 'Avançado',
    duration: '60 horas',
    area: 'banco-de-dados',
    professor: 'Carla Santos',
    rating: 4.6,
  },
  // UI/UX (3 cursos)
  {
    title: 'Figma do Básico ao Profissional',
    subtitle: 'Design de interfaces e prototipagem colaborativa no Figma',
    level: 'Iniciante ao Avançado',
    duration: '55 horas',
    area: 'ui-ux',
    professor: 'Beatriz Nascimento',
    rating: 4.9,
  },
  {
    title: 'UX Research e Design Thinking',
    subtitle: 'Metodologias para criar experiências centradas no usuário',
    level: 'Intermediário',
    duration: '40 horas',
    area: 'ui-ux',
    professor: 'Thiago Monteiro',
    rating: 4.7,
  },
  {
    title: 'Design System e Component Libraries',
    subtitle: 'Construa sistemas de design escaláveis e consistentes',
    level: 'Avançado',
    duration: '50 horas',
    area: 'ui-ux',
    professor: 'Camila Duarte',
    rating: 4.8,
  },
  // Projetos com Scrum (3 cursos)
  {
    title: 'Fundamentos do Scrum',
    subtitle: 'Metodologia ágil para equipes de alto desempenho',
    level: 'Iniciante',
    duration: '20 horas',
    area: 'scrum',
    professor: 'André Barbosa',
    rating: 4.8,
  },
  {
    title: 'Gestão Ágil com Kanban',
    subtitle: 'Visualize o fluxo de trabalho e elimine gargalos na equipe',
    level: 'Iniciante ao Intermediário',
    duration: '25 horas',
    area: 'scrum',
    professor: 'Vanessa Pereira',
    rating: 4.6,
  },
  {
    title: 'SAFe: Scaled Agile Framework',
    subtitle: 'Escalando agilidade para organizações e grandes equipes',
    level: 'Avançado',
    duration: '35 horas',
    area: 'scrum',
    professor: 'Ricardo Gomes',
    rating: 4.7,
  },
  // DevOps com Nuvem (3 cursos)
  {
    title: 'Docker e Containerização',
    subtitle: 'Empacote e execute aplicações em containers de forma eficiente',
    level: 'Intermediário',
    duration: '45 horas',
    area: 'devops',
    professor: 'Felipe Cardoso',
    rating: 4.9,
  },
  {
    title: 'AWS para Desenvolvedores',
    subtitle: 'Serviços essenciais da Amazon Web Services na prática',
    level: 'Intermediário ao Avançado',
    duration: '70 horas',
    area: 'devops',
    professor: 'Natalia Ribeiro',
    rating: 4.8,
  },
  {
    title: 'CI/CD com GitHub Actions',
    subtitle: 'Automatize builds, testes e deploys com pipelines modernos',
    level: 'Intermediário',
    duration: '35 horas',
    area: 'devops',
    professor: 'Diego Souza',
    rating: 4.7,
  },
];

export const initDatabase = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subtitle TEXT,
      level TEXT,
      duration TEXT,
      area TEXT,
      professor TEXT,
      rating REAL DEFAULT 0
    );
  `);

  const result = await db.getFirstAsync('SELECT COUNT(*) as count FROM courses');
  if (result.count === 0) {
    for (const course of COURSES) {
      await db.runAsync(
        `INSERT INTO courses (title, subtitle, level, duration, area, professor, rating)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [course.title, course.subtitle, course.level, course.duration, course.area, course.professor, course.rating]
      );
    }
  }
};

export const getAllCourses = async () => {
  return await db.getAllAsync('SELECT * FROM courses ORDER BY area, title');
};

export const getCoursesByArea = async (area) => {
  if (area === 'all') return getAllCourses();
  return await db.getAllAsync(
    'SELECT * FROM courses WHERE area = ? ORDER BY title',
    [area]
  );
};

export const searchCourses = async (query) => {
  const term = `%${query}%`;
  return await db.getAllAsync(
    `SELECT * FROM courses
     WHERE title LIKE ? OR subtitle LIKE ? OR professor LIKE ?
     ORDER BY area, title`,
    [term, term, term]
  );
};
