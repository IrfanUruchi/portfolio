import{fireEvent,render,screen}from'@testing-library/react';import{MemoryRouter}from'react-router-dom';import App from'./App';
describe('routing',()=>{it('renders a project detail route',()=>{render(<MemoryRouter initialEntries={['/projects/multi-gpu-ai-orchestrator']}><App/></MemoryRouter>);expect(screen.getByRole('heading',{level:1,name:'MGAI — Multi-GPU AI Orchestrator'})).toBeInTheDocument();expect(screen.getByRole('img',{name:/MGAI orchestration flow/i})).toBeInTheDocument()});it('renders the publication archive and book',()=>{render(<MemoryRouter initialEntries={['/research']}><App/></MemoryRouter>);expect(screen.getByRole('heading',{level:1,name:'Research & Publications'})).toBeInTheDocument();expect(screen.getByRole('heading',{level:2,name:'Publications'})).toBeInTheDocument();expect(screen.getByRole('link',{name:'IULinux: Designing and Building a Linux Distribution'})).toHaveAttribute('href','/iulinux#publications')});it('renders the models route',()=>{render(<MemoryRouter initialEntries={['/models']}><App/></MemoryRouter>);expect(screen.getByRole('heading',{level:1,name:'Models & Experiments'})).toBeInTheDocument();expect(screen.getByText('Qwen3 14B BuildEng')).toBeInTheDocument()});it('redirects the legacy book route to the IULinux publications section',()=>{render(<MemoryRouter initialEntries={['/books/iulinux']}><App/></MemoryRouter>);expect(screen.getByRole('heading',{level:3,name:'IULinux: Designing and Building a Linux Distribution'})).toBeInTheDocument();expect(screen.getByRole('region',{name:'Publications'})).toHaveFocus();expect(screen.getByRole('link',{name:'Read handbook online'})).toHaveAttribute('href','https://iulinux-website.pages.dev/assets/downloads/IULinux-0.2-Beta2-Handbook.pdf');expect(screen.getAllByText(/10\.5281\/zenodo\.24443249/).length).toBeGreaterThan(0);expect(screen.getByText(/10\.5281\/zenodo\.24443248/)).toBeInTheDocument()});it('renders a verified publication detail route',()=>{render(<MemoryRouter initialEntries={['/research/distributed-task-orchestration']}><App/></MemoryRouter>);expect(screen.getByRole('heading',{level:1,name:'Distributed Task Orchestration System: Persistent Queuing and Capability-Aware Scheduling Across Heterogeneous Workers'})).toBeInTheDocument();expect(screen.getByText(/10\.5281\/zenodo\.24435432/)).toBeInTheDocument()});it('renders the Smart Study Planner privacy route',()=>{render(<MemoryRouter initialEntries={['/ios/smart-study-planner/privacy-policy']}><App/></MemoryRouter>);expect(screen.getByRole('heading',{level:1,name:'Privacy Policy.'})).toBeInTheDocument()});it('renders the custom 404',()=>{render(<MemoryRouter initialEntries={['/does-not-exist']}><App/></MemoryRouter>);expect(screen.getByText('Error 404')).toBeInTheDocument()})});

describe('PlayAIground release and privacy information', () => {
  it('distinguishes the upcoming update from the App Store release', () => {
    render(<MemoryRouter initialEntries={['/ios/playaiground']}><App /></MemoryRouter>);
    expect(screen.getByText(/An upcoming Apple Intelligence update adds/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download on the App Store/ })).toHaveAttribute('href', 'https://apps.apple.com/app/id6751442927');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/ios/playaiground/privacy-policy');
  });

  it('opens the standalone policy directly and covers both releases', () => {
    render(<MemoryRouter initialEntries={['/ios/playaiground/privacy-policy']}><App /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Current App Store release' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Upcoming Apple Intelligence update' })).toBeInTheDocument();
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://irfanuruchi.in/ios/playaiground/privacy-policy');
    expect(screen.getByRole('link', { name: 'App Store privacy listing' })).toHaveAttribute('href', 'https://apps.apple.com/app/id6751442927');
    fireEvent.click(screen.getByRole('link', { name: 'my contact page' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Contact.' })).toBeInTheDocument();
  });
});
