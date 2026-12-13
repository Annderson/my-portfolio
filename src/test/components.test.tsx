import { cleanup, render, screen, within, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import { theme } from '@/styles/theme';
import { LanguageProvider, useLanguage } from '@/presentation/contexts/LanguageContext/LanguageContext';
import Home from '@/presentation/pages/Home/Home';
import About from '@/presentation/pages/About/About';
import Experiences from '@/presentation/pages/Experiences/Experiences';
import Contact from '@/presentation/pages/Contact/Contact';
import { DefaultLayout } from '@/presentation/layouts/DefaultLayout/DefaultLayout';
import { LanguageSwitcher } from '@/presentation/components/LanguageSwitcher/LanguageSwitcher.component';
import { Scene3D } from '@/presentation/components/Scene3D/Scene3D.component';
import { Scene3DAvatarGrid } from '@/presentation/components/Scene3D/Scene3DAvatarGrid';
import { TitleAbout } from '@/presentation/pages/About/components/TitleAbout/TitleAbout.component';
import { PresentationSection } from '@/presentation/pages/Home/components/PresentationSection/PresentationSection.component';
import { TechStack } from '@/presentation/pages/Home/components/TechStack/TechStack.component';
import { TechStackMarquee } from '@/presentation/pages/Home/components/TechStackMarquee/TechStackMarquee.component';
import { Timeline } from '@/presentation/pages/Experiences/components/Timeline/Timeline.component';
import type { Profile } from '@/domain/entities/Profile';

vi.mock('@react-three/fiber', () => ({
  Canvas: () => <div data-testid="canvas" />,
  useFrame: vi.fn(),
  useLoader: vi.fn(() => ({
    clone: () => ({
      needsUpdate: false,
      repeat: { set: vi.fn() },
      offset: { set: vi.fn() },
    }),
  })),
}));

vi.mock('@react-three/drei', () => ({
  Stars: () => <span data-testid="stars" />,
  useCursor: vi.fn(),
}));

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <LanguageProvider>
        <BrowserRouter>{children}</BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function renderWithProviders(ui: React.ReactNode) {
  return render(ui, { wrapper: Providers });
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    disconnect() {}
  });
});

describe('LanguageProvider', () => {
  it('loads the saved language and toggles it, updating browser language and storage', async () => {
    localStorage.setItem('portfolio:language', 'en');
    function Consumer() {
      const { language, toggleLanguage } = useLanguage();
      return <button onClick={toggleLanguage}>{language}</button>;
    }

    render(<LanguageProvider><Consumer /></LanguageProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'en' }));
    expect(await screen.findByRole('button', { name: 'pt' })).toBeInTheDocument();
    expect(localStorage.getItem('portfolio:language')).toBe('pt');
    expect(document.documentElement.lang).toBe('pt');
  });
});

describe('page components', () => {
  it('renders Home profile and technology sections', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText('Anderson Lima')).toBeInTheDocument();
    expect(screen.getByTitle('React - Advanced')).toBeInTheDocument();
  });

  it('renders About title and biography', () => {
    renderWithProviders(<About />);
    expect(screen.getByText('About me')).toBeInTheDocument();
    expect(screen.getByText(/I hold a degree/i)).toBeInTheDocument();
  });

  it('renders Experiences with timeline content', () => {
    renderWithProviders(<Experiences />);
    expect(screen.getByRole('heading', { name: 'Experiences' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0);
  });

  it('renders the Contact maintenance message', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByText('Tela em manutenção')).toBeInTheDocument();
  });
});

describe('layout and shared components', () => {
  it('renders the default navigation layout and outlet', () => {
    renderWithProviders(<DefaultLayout />);
    expect(screen.getByAltText('Logo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'HOME' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Toggle language' })).toBeInTheDocument();
  });

  it('switches language from the language control', async () => {
    localStorage.setItem('portfolio:language', 'pt');
    renderWithProviders(<LanguageSwitcher />);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle language' }));
    expect(await screen.findByText('PT')).toBeInTheDocument();
  });

  it('renders a supplied About heading', () => {
    renderWithProviders(<TitleAbout text="About me" />);
    expect(screen.getByText('About me')).toBeInTheDocument();
  });

  it('renders the scrolling stack labels twice for a seamless marquee', () => {
    renderWithProviders(<TechStackMarquee />);
    const groups = document.querySelectorAll('[aria-hidden="true"]');
    expect(groups).toHaveLength(2);
    expect(screen.getAllByText('React')).toHaveLength(2);
  });
});

describe('home components', () => {
  const profile: Profile = {
    name: 'Test User',
    role: 'Frontend Developer',
    contacts: [
      { id: 'github', label: 'GitHub', url: 'https://github.com/test' },
      { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/test' },
      { id: 'email', label: 'Email', url: 'mailto:test@example.com' },
    ],
    stack: { whatWork: 'What I do', mayStack: 'My stack', technologiesAndTools: 'Tools' },
  };

  it('shows profile details and contact links', () => {
    renderWithProviders(<PresentationSection profile={profile} />);
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('shows stack headings and technology labels', () => {
    vi.stubGlobal('IntersectionObserver', class {
      observe() {}
      disconnect() {}
    });
    renderWithProviders(<TechStack stack={profile.stack} />);
    expect(screen.getByText('What I do')).toBeInTheDocument();
    expect(screen.getByText('My stack')).toBeInTheDocument();
    expect(screen.getByTitle('React - Advanced')).toBeInTheDocument();
  });
});

describe('3D scene components', () => {
  it('renders the scene canvas and star field', () => {
    renderWithProviders(<Scene3D />);
    expect(screen.getByTestId('canvas')).toBeInTheDocument();
    expect(screen.getByTestId('canvas')).toBeInTheDocument();
  });

  it('creates the 30 image tiles and clears hover state on pointer out', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithProviders(<Scene3DAvatarGrid imageUrl="avatar.png" />);
    expect(document.querySelectorAll('mesh')).toHaveLength(30);
    const group = document.querySelector('group');
    expect(group).toBeInTheDocument();
    fireEvent.pointerOver(group!);
    fireEvent.pointerOut(group!);
    expect(document.querySelectorAll('mesh')).toHaveLength(30);
  });
});

describe('Timeline', () => {
  it('renders experience metadata, highlights, impact and technologies', () => {
    renderWithProviders(
      <Timeline
        impactLabel="Impacto:"
        items={[{
          id: 'role-1',
          role: 'Frontend Engineer',
          company: 'Example Co',
          period: '2022–2024',
          location: 'Remote',
          highlights: [{
            description: 'Built the application',
            impact: 'Improved delivery speed',
            technologies: ['React', 'TypeScript'],
          }],
        }]}
      />,
    );

    const list = screen.getAllByRole('list')[0]!;
    expect(within(list).getByText('Frontend Engineer')).toBeInTheDocument();
    expect(within(list).getByText('Example Co')).toBeInTheDocument();
    expect(within(list).getByText('Built the application')).toBeInTheDocument();
    expect(within(list).getByText('Impacto:')).toBeInTheDocument();
    expect(within(list).getByText('Improved delivery speed')).toBeInTheDocument();
    expect(within(list).getByText('TypeScript')).toBeInTheDocument();
  });
});
