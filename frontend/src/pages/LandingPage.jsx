import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  BarChart3,
  LogIn,
} from 'lucide-react';
import Logo from '../components/Logo';
import Button from '../components/Button';
import Drawer from '../components/Drawer';
import { authService } from '../services/auth.service';
import './LandingPage.css';
import Footer from "../components/Footer.jsx";

const navItems = [
  { label: 'Главная', href: '#home' },
  { label: 'Возможности', href: '#features' },
];

function LandingHeader({ onMenuClick, isAuthenticated }) {
  return (
    <header className="landing-header">
      <div className="landing-header-container">
        <a href={isAuthenticated ? '/goals' : '/'} className="logo-link">
          <Logo />
        </a>

        <div className="landing-header-actions">
          {!isAuthenticated && (
            <a href="/auth" className="landing-signin-link">
              <LogIn size={16} />
              <span>Войти</span>
            </a>
          )}

          <button
            onClick={onMenuClick}
            className="landing-menu-btn"
            aria-label="Открыть меню"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg">
        <div className="hero-bg-gradient" />
        <div className="hero-bg-grid" />
      </div>

      <div className="hero-container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hero-content"
          >
            <h1 className="hero-title">
              Цели. Статистика. Всё для ваше развития
            </h1>

            <p className="hero-text">
              Создавайте цели, выбирайте цвета и контролируйте прогресс без
              лишней сложности.
            </p>

            <div className="hero-actions">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => {
                  window.location.href = '/auth';
                }}
              >
                Начать бесплатно
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hero-visual"
          >
            <div className="hero-mockup">
              <div className="hero-mockup-bg" />
              <div className="hero-mockup-content">
                <div className="hero-mockup-sidebar">
                  <div className="hero-mockup-item" />
                  <div className="hero-mockup-item" />
                  <div className="hero-mockup-item" />
                  <div className="hero-mockup-item" />
                </div>
                <div className="hero-mockup-main">
                  <div className="hero-mockup-header" />
                  <div className="hero-mockup-cards">
                    <div className="hero-mockup-card" />
                    <div className="hero-mockup-card" />
                    <div className="hero-mockup-card" />
                  </div>
                  <div className="hero-mockup-big-card" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ValueCards() {
  const items = [
    {
      icon: <ShieldCheck size={20} />,
      title: 'Минимализм без компромиссов',
      text: 'Чистые интерфейсы, контрастные цвета.',
    },
    {
      icon: <BarChart3 size={20} />,
      title: 'Гибкая цветовая система',
      text: 'Любые акценты для целей.',
    },
    {
      icon: <Sparkles size={20} />,
      title: 'Адаптивно',
      text: 'От телефона до десктопа.',
    },
  ];

  return (
    <section id="features" className="value-section">
      <div className="value-container">
        <div className="value-grid">
          {items.map((item, index) => {
            return <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="value-card"
            >
              <div className="value-card-icon">{item.icon}</div>
              <h3 className="value-card-title">{item.title}</h3>
              <p className="value-card-text">{item.text}</p>
              <span className="value-card-accent" />
            </motion.div>
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturePreview() {
  return (
    <section className="feature-section">
      <div className="feature-container">
        <div className="feature-grid">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="feature-content"
          >
            <h2 className="feature-title">
              Визуализация прогресса без лишнего
            </h2>
            <p className="feature-text">
              Лёгкие карточки, тонкие бордеры и аккуратные тени. Цвета целей
              могут быть любыми — интерфейс всегда останется читабельным и
              аккуратным.
            </p>
            <ul className="feature-list">
              {[
                'Персональные акценты для целей',
                'Удобные фильтры',
                'Полезная статистика',
              ].map((text) => (
                <li key={text}>
                  <CheckCircle2 size={20} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="feature-visual"
          >
            <div className="feature-mockup">
              <div className="feature-mockup-grid">
                <div className="feature-mockup-card" />
                <div className="feature-mockup-card" />
                <div className="feature-mockup-card" />
                <div className="feature-mockup-big" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    {
      n: '01',
      t: 'Создайте цель',
      d: 'Определите метрику и желаемый результат.',
    },
    {
      n: '02',
      t: 'Выберите цвет',
      d: 'Установите акцент для наглядности и мотивации.',
    },
    {
      n: '03',
      t: 'Отслеживайте прогресс',
      d: 'Виджеты и графики — всё под рукой.',
    },
  ];

  return (
    <section className="steps-section">
      <div className="steps-container">
        <h2 className="steps-title">Как это работает</h2>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="steps-card"
            >
              <div className="steps-number">{step.n}</div>
              <div className="steps-card-title">{step.t}</div>
              <div className="steps-card-text">{step.d}</div>
              <span className="steps-divider" />
              <span className="steps-accent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      window.location.href = '/goals';
    }
  }, [isAuthenticated]);

  return (
    <div className="landing-page">
      <LandingHeader onMenuClick={() => setDrawerOpen(true)} isAuthenticated={isAuthenticated} />

      <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <nav className="landing-nav">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="landing-nav-item"
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="landing-nav-divider" />
          <Button
            variant="primary"
            rightIcon={<ArrowRight size={16} />}
            onClick={() => {
              window.location.href = '/auth';
            }}
            className="landing-nav-button"
          >
            Начать бесплатно
          </Button>
        </nav>
      </Drawer>

      <main>
        <Hero />
        <ValueCards />
        <FeaturePreview />
        <Steps />
      </main>

      <Footer />
    </div>
  );
}
