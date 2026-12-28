import { BrandLogo } from '../common/BrandLogo.jsx';

export const AuthLayout = ({ children, login = false }) => (
  <main className={login ? "access login" : "access"}>
    <aside className="vista">
      <BrandLogo size="lg" variant="light" />
      <div className="vista-copy">
        <h2>Less noise.<br />More focus.</h2>
        <p>One place for your tasks, priorities and deadlines.</p>
      </div>
    </aside>
    <section className="access-form">{children}</section>
  </main>
);
