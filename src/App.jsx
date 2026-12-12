import { createContext, useContext, useEffect, useState } from 'react';
import './App.css';
import { translations } from './translations';
import {
  Mail,
  Shield,
  Code2,
  Cloud,
  Brain,
  FolderGit2,
  Menu,
  X,
  Sun,
  Moon,
  Send
} from 'lucide-react';

const profile = {
  name: 'Zakaria Aboulkacem',
  role: 'Développeur Full Stack',
  specialization: 'Cybersécurité / Cloud / Intelligence artificielle',
  location: 'Casablanca, Maroc',
  email: 'zakariaaboulkacem3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zakaria-aboulkacem-35466b2b9/',
  github: 'https://github.com/ZakariaAboulkacem',
  summary:
    'Je conçois des applications web, des infrastructures cloud et des solutions de sécurité. J’aime transformer un besoin technique en solution claire, testable et sécurisée.'
};

const formSubmitEndpoint = 'https://formsubmit.co/ajax/503e4ba6fbe664a88f2256e81a661b58';

const skills = [
  {
    title: 'Cybersécurité & réseaux',
    icon: <Shield />,
    items: ['SOC & SIEM', 'Wazuh', 'Analyse de menaces', 'IPv4 / IPv6', 'CCNA 1-3', 'IoT Security']
  },
  {
    title: 'Développement',
    icon: <Code2 />,
    items: ['Python / Django', 'Java / Spring Boot', 'PHP', 'React', 'Angular', 'Node.js', 'Flutter']
  },
  {
    title: 'Systèmes & Cloud',
    icon: <Cloud />,
    items: ['Linux', 'Docker', 'Virtualisation', 'Proxmox', 'Azure', 'Oracle RAC', 'MySQL / MongoDB']
  },
  {
    title: 'Data & Méthodes',
    icon: <Brain />,
    items: ['Machine Learning', 'Deep Learning', 'DevSecOps', 'CI/CD', 'Agilité', 'Gestion de projet']
  }
];

const technologyLogos = [
  { name: 'VS Code', mark: 'VC', style: 'vscode' },
  { name: 'Git', mark: 'G', style: 'git' },
  { name: 'GitHub', mark: 'GH', style: 'github' },
  { name: 'Docker', mark: 'D', style: 'docker' },
  { name: 'Postman', mark: 'Pm', style: 'postman' },
  { name: 'Linux', mark: 'L', style: 'linux' },
  { name: 'Azure', mark: 'Az', style: 'azure' },
  { name: 'Proxmox', mark: 'P', style: 'proxmox' },
  { name: 'Jenkins', mark: 'Jk', style: 'jenkins' },
  { name: 'Figma', mark: 'Fi', style: 'figma' },
  { name: 'MySQL', mark: 'SQL', style: 'mysql' },
  { name: 'MongoDB', mark: 'M', style: 'mongodb' }
];

const experiences = [
  {
    period: '2026',
    date: 'Avril — Juin',
    role: 'Stage de fin d’études',
    company: 'ESTC',
    description:
      'Conception d’une plateforme cloud académique haute disponibilité : cluster Proxmox, stockage SAN, FastAPI et accès web Guacamole.',
    tags: ['Cloud', 'Proxmox', 'FastAPI', 'High Availability']
  },
  {
    period: '2025',
    date: 'Avril — Mai',
    role: 'Développeur Full Stack',
    company: 'CITT',
    description:
      'Développement complet d’une plateforme e-commerce avec gestion des produits, utilisateurs et commandes.',
    tags: ['Spring Boot', 'Angular', 'REST API']
  },
  {
    period: '2024',
    date: 'Juillet',
    role: 'Développeur IoT',
    company: 'CITT',
    description:
      'Contrôle vocal d’un robot via Python, Bluetooth et Arduino dans un environnement embarqué.',
    tags: ['Python', 'Bluetooth', 'Arduino']
  }
];

const projects = [
  {
    number: '01',
    title: 'CyberShield IDS',
    category: 'Cybersécurité & IA',
    description:
      'Détection d’intrusions réseau en temps réel avec XGBoost et Deep Learning.',
    result: '98% de précision',
    tags: ['Python', 'XGBoost', 'Deep Learning']
  },
  {
    number: '02',
    title: 'Simulation Ransomware',
    category: 'Détection d’intrusions',
    description:
      'Simulation d’attaque contrôlée, détection et analyse au travers de Wazuh, FIM et Auditd.',
    result: 'SOC lab',
    tags: ['Wazuh', 'SIEM', 'Linux']
  },
  {
    number: '03',
    title: 'Infrastructure Cloud HA',
    category: 'Ingénierie Cloud',
    description:
      'Infrastructure académique haute disponibilité avec cluster, SAN et accès sécurisé.',
    result: 'Architecture HA',
    tags: ['Proxmox', 'SAN', 'Guacamole']
  },
  {
    number: '04',
    title: 'Cluster Oracle RAC',
    category: 'Infrastructure de données',
    description:
      'Déploiement d’un cluster Oracle RAC sur serveurs Linux avec base partagée.',
    result: 'Cluster HA',
    tags: ['Oracle', 'Linux', 'SAN']
  },
  {
    number: '05',
    title: 'Pipeline CI/CD',
    category: 'Automatisation & DevOps',
    description:
      'Automatisation du build, des tests et du déploiement d’une application React/Flask.',
    result: 'Déploiement auto.',
    tags: ['Jenkins', 'Docker', 'React']
  },
  {
    number: '06',
    title: 'Passerelle VPN Azure',
    category: 'Sécurité réseau',
    description:
      'Configuration d’un tunnel VPN sécurisé avec certificats et réseau virtuel Azure.',
    result: 'VPN sécurisé',
    tags: ['Azure', 'VPN', 'Networking']
  }
];

const BOARD_SIZE = 5;
const chessGlyphs = {
  white: { K: '♔', R: '♖', P: '♙' },
  black: { K: '♚', R: '♜', P: '♟' }
};
const chessPieceValues = { P: 1, R: 3, K: 100 };

function createChessBoard() {
  const board = Array(BOARD_SIZE * BOARD_SIZE).fill(null);

  board[1] = { type: 'R', color: 'black' };
  board[2] = { type: 'K', color: 'black' };
  board[3] = { type: 'R', color: 'black' };
  board[6] = { type: 'P', color: 'black' };
  board[8] = { type: 'P', color: 'black' };
  board[16] = { type: 'P', color: 'white' };
  board[18] = { type: 'P', color: 'white' };
  board[21] = { type: 'R', color: 'white' };
  board[22] = { type: 'K', color: 'white' };
  board[23] = { type: 'R', color: 'white' };

  return board;
}

function getPossibleMoves(board, from) {
  const piece = board[from];
  if (!piece) return [];

  const row = Math.floor(from / BOARD_SIZE);
  const column = from % BOARD_SIZE;
  const moves = [];

  if (piece.type === 'K') {
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
        if (rowOffset === 0 && columnOffset === 0) continue;
        const targetRow = row + rowOffset;
        const targetColumn = column + columnOffset;
        if (targetRow < 0 || targetRow >= BOARD_SIZE || targetColumn < 0 || targetColumn >= BOARD_SIZE) continue;

        const target = targetRow * BOARD_SIZE + targetColumn;
        if (!board[target] || board[target].color !== piece.color) moves.push(target);
      }
    }
  }

  if (piece.type === 'R') {
    for (const [rowStep, columnStep] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let targetRow = row + rowStep;
      let targetColumn = column + columnStep;

      while (targetRow >= 0 && targetRow < BOARD_SIZE && targetColumn >= 0 && targetColumn < BOARD_SIZE) {
        const target = targetRow * BOARD_SIZE + targetColumn;
        if (board[target]) {
          if (board[target].color !== piece.color) moves.push(target);
          break;
        }
        moves.push(target);
        targetRow += rowStep;
        targetColumn += columnStep;
      }
    }
  }

  if (piece.type === 'P') {
    const direction = piece.color === 'white' ? -1 : 1;
    const nextRow = row + direction;

    if (nextRow >= 0 && nextRow < BOARD_SIZE) {
      const forward = nextRow * BOARD_SIZE + column;
      if (!board[forward]) moves.push(forward);

      for (const columnOffset of [-1, 1]) {
        const targetColumn = column + columnOffset;
        if (targetColumn < 0 || targetColumn >= BOARD_SIZE) continue;
        const target = nextRow * BOARD_SIZE + targetColumn;
        if (board[target] && board[target].color !== piece.color) moves.push(target);
      }
    }
  }

  return moves;
}

function isSquareAttacked(board, target, byColor) {
  const targetRow = Math.floor(target / BOARD_SIZE);
  const targetColumn = target % BOARD_SIZE;

  return board.some((piece, index) => {
    if (!piece || piece.color !== byColor) return false;

    const row = Math.floor(index / BOARD_SIZE);
    const column = index % BOARD_SIZE;
    const rowDistance = targetRow - row;
    const columnDistance = targetColumn - column;

    if (piece.type === 'K') {
      return Math.max(Math.abs(rowDistance), Math.abs(columnDistance)) === 1;
    }

    if (piece.type === 'P') {
      const direction = byColor === 'white' ? -1 : 1;
      return rowDistance === direction && Math.abs(columnDistance) === 1;
    }

    if (piece.type === 'R' && (row === targetRow || column === targetColumn)) {
      const rowStep = Math.sign(rowDistance);
      const columnStep = Math.sign(columnDistance);
      let checkRow = row + rowStep;
      let checkColumn = column + columnStep;

      while (checkRow !== targetRow || checkColumn !== targetColumn) {
        if (board[checkRow * BOARD_SIZE + checkColumn]) return false;
        checkRow += rowStep;
        checkColumn += columnStep;
      }
      return true;
    }

    return false;
  });
}

function findKing(board, color) {
  return board.findIndex((piece) => piece?.type === 'K' && piece.color === color);
}

function applyChessMove(board, from, to) {
  const nextBoard = [...board];
  const piece = nextBoard[from];
  if (!piece) return nextBoard;

  nextBoard[from] = null;
  const targetRow = Math.floor(to / BOARD_SIZE);
  const promotes = piece.type === 'P' && (targetRow === 0 || targetRow === BOARD_SIZE - 1);
  nextBoard[to] = promotes ? { ...piece, type: 'R' } : piece;
  return nextBoard;
}

function getLegalMoves(board, from) {
  const piece = board[from];
  if (!piece) return [];

  return getPossibleMoves(board, from).filter((to) => {
    const nextBoard = applyChessMove(board, from, to);
    const king = findKing(nextBoard, piece.color);
    const opponent = piece.color === 'white' ? 'black' : 'white';
    return king !== -1 && !isSquareAttacked(nextBoard, king, opponent);
  });
}

function getAllLegalMoves(board, color) {
  return board.flatMap((piece, from) => (
    piece?.color === color
      ? getLegalMoves(board, from).map((to) => ({ from, to }))
      : []
  ));
}

function chooseComputerMove(board) {
  const moves = getAllLegalMoves(board, 'black');
  if (moves.length === 0) return null;

  const scoredMoves = moves.map((move) => {
    const captured = board[move.to];
    if (captured?.type === 'K') return { ...move, score: 1000 };

    const nextBoard = applyChessMove(board, move.from, move.to);
    const whiteCanCaptureKing = getAllLegalMoves(nextBoard, 'white').some(({ to }) => (
      nextBoard[to]?.type === 'K' && nextBoard[to].color === 'black'
    ));

    return {
      ...move,
      score: (captured ? chessPieceValues[captured.type] * 10 : 0) - (whiteCanCaptureKing ? 100 : 0)
    };
  });
  const bestScore = Math.max(...scoredMoves.map(({ score }) => score));
  const bestMoves = scoredMoves.filter(({ score }) => score === bestScore);
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

const navLinks = [
  ['projects', 'projects'],
  ['skills', 'skills'],
  ['experience', 'experience'],
  ['about', 'about'],
  ['game', 'game'],
  ['contact', 'contact']
];

const currentYear = new Date().getFullYear();

const I18nContext = createContext({ language: 'fr', text: translations.fr });

function useI18n() {
  return useContext(I18nContext);
}

function scrollToSection(event, id, closeMenu) {
  event.preventDefault();
  closeMenu?.();
  const target = document.getElementById(id);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = window.scrollY;
  const targetTop = Math.max(0, target.getBoundingClientRect().top + start - 96);
  const distance = Math.abs(targetTop - start);
  const duration = prefersReducedMotion ? 0 : Math.min(1600, Math.max(1050, distance * 0.78));

  window.history.replaceState(null, '', `#${id}`);
  target.classList.remove('is-visible');

  if (window.portfolioScrollFrame) {
    window.cancelAnimationFrame(window.portfolioScrollFrame);
  }

  if (duration === 0) {
    window.scrollTo(0, targetTop);
    window.requestAnimationFrame(() => target.classList.add('is-visible'));
    return;
  }

  const startedAt = window.performance.now();
  const animate = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, start + (targetTop - start) * eased);
    if (progress < 1) {
      window.portfolioScrollFrame = window.requestAnimationFrame(animate);
    } else {
      window.portfolioScrollFrame = null;
      window.setTimeout(() => target.classList.add('is-visible'), 180);
    }
  };

  window.requestAnimationFrame(animate);
}

function Navbar({ theme, onToggleTheme, language, onChangeLanguage }) {
  const { text } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <a className="brand" href="#about" aria-label={text.nav.home} onClick={(event) => scrollToSection(event, 'about', () => setIsOpen(false))}>
          <span>ZA</span>
          <b>.</b>
        </a>

        <div className="nav-links">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={(event) => scrollToSection(event, id)}>{text.nav[label]}</a>
          ))}
        </div>

        <div className="language-switch" role="group" aria-label={text.nav.language}>
          {['fr', 'en', 'ar'].map((option) => (
            <button
              className={language === option ? 'is-active' : ''}
              key={option}
              type="button"
              aria-pressed={language === option}
              onClick={() => onChangeLanguage(option)}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`${theme === 'light' ? text.nav.dark : text.nav.light}`}
          title={theme === 'light' ? text.nav.dark : text.nav.light}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          <span>{theme === 'light' ? text.nav.dark : text.nav.light}</span>
        </button>

        <a className="nav-contact" href="#contact" onClick={(event) => scrollToSection(event, 'contact')}>
          <Mail size={16} /> {text.nav.contactButton}
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? text.nav.closeMenu : text.nav.openMenu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={(event) => scrollToSection(event, id, () => setIsOpen(false))}>
              {text.nav[label]}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const { text } = useI18n();

  return (
    <header className="hero" id="about">
      <div className="hero-grid">
        <div className="hero-art" aria-hidden="true">
          <div className="art-halo" />
          <div className="profile-photo-shell">
            <img src="/photo_de_za.jpg" alt="" />
            <div className="profile-photo-badge">
              <span>{text.hero.masterBadge}</span>
              <strong>FST SETTAT</strong>
            </div>
          </div>
        </div>

        <div className="hero-content">
          <p className="eyebrow">{profile.name} — {text.location}</p>
          <h1><span>{text.hero.titleFirst}</span><br />{text.hero.titleSecond}</h1>
          <p className="hero-specialization">{text.hero.specialization}</p>
          <p className="hero-master">{text.hero.master}</p>
          <p className="hero-summary">{text.hero.summary}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              <Mail size={18} /> {text.hero.contact}
            </a>
            <a className="button button-secondary" href="#projects">
              {text.hero.projects} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-proof">
            <div className="hero-stats">
              <div><strong>06</strong><span>{text.hero.statsProjects}</span></div>
              <div><strong>03</strong><span>{text.hero.statsExperience}</span></div>
            </div>
            <div className="hero-socials" aria-label={text.hero.socialLabel}>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <b>↗</b></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <b>↗</b></a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function TechnologyStack() {
  const { text } = useI18n();

  return (
    <div className="technology-strip" role="group" aria-label={text.tech.title}>
      <div className="container technology-strip-inner">
        <div className="technology-intro">
          <strong>{text.tech.title}</strong>
          <span>{text.tech.subtitle}</span>
        </div>
        <div className="technology-logos">
          {technologyLogos.map((technology) => (
            <div className="technology-logo" key={technology.name}>
              <span className={`technology-mark technology-mark-${technology.style}`} aria-hidden="true">
                {technology.mark}
              </span>
              <span>{technology.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ number, kicker, title }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p>{kicker}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

function Skills() {
  const { text } = useI18n();

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading number="01" kicker={text.sections.skillsKicker} title={text.sections.skillsTitle} />
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.title}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{text.skills[index].title}</h3>
              <ul>
                {text.skills[index].items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const { text } = useI18n();

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionHeading number="02" kicker={text.sections.experienceKicker} title={text.sections.experienceTitle} />
        <div className="timeline">
          {experiences.map((item, index) => (
            <article className="timeline-item" key={item.role}>
              <div className="timeline-year">
                <span>{item.period}</span>
                <small>{text.experience[index].date}</small>
              </div>
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content">
                <p className="timeline-company">{item.company}</p>
                <h3>{text.experience[index].role}</h3>
                <p>{text.experience[index].description}</p>
                <div className="tag-list">
                  {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const { text } = useI18n();

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading number="03" kicker={text.sections.projectsKicker} title={text.sections.projectsTitle} />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-top">
                <span>{project.number}</span>
                <FolderGit2 />
              </div>
              <p className="project-category">{text.projects[index].category}</p>
              <h3>{text.projects[index].title}</h3>
              <p className="project-description">{text.projects[index].description}</p>
              <div className="project-result">
                <span>Résultat</span>
                <strong>{text.projects[index].result}</strong>
              </div>
              <div className="tag-list">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CyberGame() {
  const { text } = useI18n();
  const [board, setBoard] = useState(createChessBoard);
  const [turn, setTurn] = useState('white');
  const [selected, setSelected] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [gameStatus, setGameStatus] = useState('playing');
  const [finishReason, setFinishReason] = useState('capture');
  const legalMoves = selected === null ? [] : getLegalMoves(board, selected);

  useEffect(() => {
    if (turn !== 'black' || gameStatus !== 'playing') return undefined;

    const timer = window.setTimeout(() => {
      const move = chooseComputerMove(board);
      if (!move) {
        setFinishReason('no-moves');
        setGameStatus('white-won');
        return;
      }

      const captured = board[move.to];
      const nextBoard = applyChessMove(board, move.from, move.to);
      setBoard(nextBoard);
      setLastMove(move);
      setSelected(null);

      if (captured?.type === 'K') {
        setFinishReason('capture');
        setGameStatus('black-won');
      } else if (getAllLegalMoves(nextBoard, 'white').length === 0) {
        setFinishReason('no-moves');
        setGameStatus('black-won');
      } else {
        setTurn('white');
      }
    }, 450);

    return () => window.clearTimeout(timer);
  }, [board, gameStatus, turn]);

  function restartGame() {
    setBoard(createChessBoard());
    setTurn('white');
    setSelected(null);
    setLastMove(null);
    setGameStatus('playing');
    setFinishReason('capture');
  }

  function handleSquareClick(index) {
    if (turn !== 'white' || gameStatus !== 'playing') return;

    if (selected !== null && legalMoves.includes(index)) {
      const captured = board[index];
      const nextBoard = applyChessMove(board, selected, index);
      setBoard(nextBoard);
      setLastMove({ from: selected, to: index });
      setSelected(null);

      if (captured?.type === 'K') {
        setFinishReason('capture');
        setGameStatus('white-won');
      } else {
        setTurn('black');
      }
      return;
    }

    if (board[index]?.color === 'white') {
      setSelected(selected === index ? null : index);
    } else {
      setSelected(null);
    }
  }

  const statusText = gameStatus === 'white-won'
    ? text.game.youWon
    : gameStatus === 'black-won'
      ? text.game.computerWon
      : turn === 'black'
        ? text.game.thinking
        : text.game.yourTurn;
  const statusDescription = gameStatus === 'white-won'
    ? finishReason === 'no-moves' ? text.game.noMoves : text.game.youWonDescription
    : gameStatus === 'black-won'
      ? finishReason === 'no-moves' ? text.game.playerNoMoves : text.game.computerWonDescription
      : turn === 'black'
        ? text.game.thinkingDescription
        : text.game.turnDescription;

  return (
    <section className="section game-section chess-section" id="game">
      <div className="container">
        <SectionHeading number="04" kicker={text.sections.gameKicker} title={text.sections.gameTitle} />
        <div className="chess-layout">
          <div className="chess-panel">
            <div className="chess-panel-header">
              <span>{text.game.match}</span>
              <span className={`chess-turn-indicator ${turn === 'white' ? 'is-player' : ''}`} />
            </div>
            <div className="chess-board" role="group" aria-label={text.game.board}>
              {board.map((piece, index) => {
                const row = Math.floor(index / BOARD_SIZE);
                const column = index % BOARD_SIZE;
                const isLegalMove = legalMoves.includes(index);
                const isLastMove = lastMove?.from === index || lastMove?.to === index;
                const classNames = [
                  'chess-square',
                  (row + column) % 2 === 0 ? 'square-light' : 'square-dark',
                  selected === index ? 'is-selected' : '',
                  isLastMove ? 'is-last-move' : '',
                  isLegalMove && piece ? 'is-capture-target' : ''
                ].filter(Boolean).join(' ');
                const file = String.fromCharCode(65 + column);
                const rank = BOARD_SIZE - row;
                const pieceName = piece
                  ? `${text.game[piece.color]} ${text.game[piece.type === 'K' ? 'king' : piece.type === 'R' ? 'rook' : 'pawn']}`
                  : text.game.empty;

                return (
                  <button
                    className={classNames}
                    key={index}
                    type="button"
                    aria-label={`${pieceName}, ${file}${rank}`}
                    aria-pressed={selected === index}
                    disabled={turn !== 'white' || gameStatus !== 'playing'}
                    onClick={() => handleSquareClick(index)}
                  >
                    {piece && <span className={`chess-piece piece-${piece.color}`}>{chessGlyphs[piece.color][piece.type]}</span>}
                    {isLegalMove && !piece && <span className="chess-move-dot" />}
                    {isLegalMove && piece && <span className="chess-capture-ring" />}
                  </button>
                );
              })}
            </div>
            <div className="chess-board-legend">
              <span><i className="legend-dot" /> {text.game.possibleMove}</span>
              <span>{text.game.legend}</span>
            </div>
          </div>

          <aside className="chess-info">
            <div className={`chess-status chess-status-${gameStatus}`} role="status" aria-live="polite">
              <span className="chess-status-mark">{gameStatus === 'playing' ? '♟' : gameStatus === 'white-won' ? '✓' : '↻'}</span>
              <div>
                <span>{gameStatus === 'playing' ? (turn === 'white' ? text.game.yourTurnLabel : text.game.computerTurnLabel) : text.game.finishedLabel}</span>
                <h3>{statusText}</h3>
                <p>{statusDescription}</p>
              </div>
            </div>

            <div className="chess-rules">
              <h3>{text.game.rulesTitle}</h3>
              <ul>
                <li>{text.game.ruleKing}</li>
                <li>{text.game.ruleRook}</li>
                <li>{text.game.rulePawn}</li>
                <li>{text.game.ruleWin}</li>
              </ul>
            </div>

            <button className="chess-restart" type="button" onClick={restartGame}>
              <span aria-hidden="true">↻</span> {text.game.restart}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { text } = useI18n();
  const [submission, setSubmission] = useState({ status: 'idle', message: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload._replyto = payload.email;
    payload._subject = `Portfolio — ${payload.subject}`;
    setSubmission({ status: 'sending', message: '' });
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);
    const formBody = new URLSearchParams();

    Object.entries(payload).forEach(([key, value]) => formBody.set(key, String(value)));

    try {
      const response = await fetch(formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          Accept: 'application/json'
        },
        body: formBody.toString(),
        signal: controller.signal
      });
      const responseText = await response.text();
      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(`FormSubmit a renvoyé une réponse invalide (HTTP ${response.status}).`);
      }

      if (!response.ok || !result || (result.success !== true && result.success !== 'true')) {
        throw new Error(result?.message || `FormSubmit a refusé la demande (HTTP ${response.status}).`);
      }

      form.reset();
      setSubmission({
        status: 'success',
        message: text.contact.sent
      });
    } catch (error) {
      console.error('Échec de l’envoi du formulaire de contact.', {
        reason: error instanceof Error ? error.message : String(error)
      });
      setSubmission({
        status: error?.name === 'AbortError' ? 'timeout' : 'error',
        message: error?.name === 'AbortError' ? text.contact.timeout : text.contact.error
      });
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading number="05" kicker={text.sections.contactKicker} title={text.sections.contactTitle} />
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="contact-lead">{text.contact.lead}</p>
            <p>{text.contact.body}</p>
            <p className="contact-helper">{text.contact.helper}</p>
          </div>

          <div className="contact-panel">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  {text.contact.name}
                  <input name="name" type="text" autoComplete="name" placeholder={text.contact.namePlaceholder} required />
                </label>
                <label>
                  {text.contact.email}
                  <input name="email" type="email" autoComplete="email" placeholder={text.contact.emailPlaceholder} required />
                </label>
              </div>
              <label>
                {text.contact.subject}
                <input name="subject" type="text" placeholder={text.contact.subjectPlaceholder} required />
              </label>
              <label>
                {text.contact.message}
                <textarea name="message" rows="5" placeholder={text.contact.messagePlaceholder} required />
              </label>
              <button
                className={`button button-primary form-submit${submission.status === 'sending' ? ' is-sending' : ''}`}
                type="submit"
                disabled={submission.status === 'sending'}
                aria-busy={submission.status === 'sending'}
                aria-label={submission.status === 'sending' ? text.contact.sending : text.contact.send}
              >
                {submission.status === 'sending'
                  ? <span className="form-submit-spinner" aria-hidden="true" />
                  : <Send size={17} />}
                {submission.status !== 'sending' && <span>{text.contact.send}</span>}
              </button>
              {submission.message && submission.status !== 'sending' && (
                <p className={`form-status form-status-${submission.status}`} role="status" aria-live="polite">
                  {submission.message}
                </p>
              )}
            </form>

            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { text } = useI18n();

  return (
    <footer>
      <div className="container footer-inner">
        <a className="brand" href="#about" onClick={(event) => scrollToSection(event, 'about')}><span>ZA</span><b>.</b></a>
        <p>{text.footer.copyright.replace('{year}', currentYear)}</p>
        <a href="#about">{text.footer.backToTop}</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('fr');
  const text = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = text.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', text.description);
  }, [language, text]);

  useEffect(() => {
    const sections = document.querySelectorAll('main > .section, main > .technology-strip');

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    sections.forEach((section) => {
      section.classList.add('section-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <I18nContext.Provider value={{ language, text }}>
      <div className="app-shell" data-theme={theme} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <Navbar
          theme={theme}
          language={language}
          onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
          onChangeLanguage={setLanguage}
        />
        <main>
          <Hero />
          <TechnologyStack />
          <Skills />
          <Experience />
          <Projects />
          <CyberGame />
          <Contact />
        </main>
        <Footer />
      </div>
    </I18nContext.Provider>
  );
}
