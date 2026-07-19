import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Radar, ShieldCheck, Sparkles } from 'lucide-react';
import { signIn } from '../auth/session';
import '../styles/login.css';

const demoEmail = 'compliance.officer@demo-bank.local';
const demoPassword = 'RegPulse!2026';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const useDemoAccount = () => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await signIn(email, password);
      navigate('/', { replace: true });
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-hero" aria-label="Regulatory Pulse overview">
        <div className="login-brand"><Radar size={22} /><span>Regulatory<span>Pulse</span></span></div>
        <div className="login-hero-copy">
          <div className="login-kicker"><Sparkles size={15} /> INTELLIGENCE, AT THE SPEED OF CHANGE</div>
          <h1>Stay ahead of every regulatory signal.</h1>
          <p>Turn European regulatory activity into clear, timely action for your compliance teams.</p>
        </div>
        <div className="signal-board" aria-hidden="true">
          <div className="signal-board-top"><span>REGULATORY SIGNALS</span><span className="signal-live"><i /> LIVE</span></div>
          <div className="signal-item critical"><span className="signal-dot" /><div><strong>ECB</strong><small>DORA guidance published</small></div><b>94</b></div>
          <div className="signal-item high"><span className="signal-dot" /><div><strong>EBA</strong><small>AML consultation opened</small></div><b>82</b></div>
          <div className="signal-item medium"><span className="signal-dot" /><div><strong>EC</strong><small>ESG draft released</small></div><b>68</b></div>
        </div>
        <p className="login-security-note"><ShieldCheck size={16} /> Secure, role-aware compliance intelligence</p>
      </section>

      <section className="login-panel">
        <div className="login-form-wrap">
          <div className="login-mobile-brand"><Radar size={22} /> Regulatory<span>Pulse</span></div>
          <p className="login-eyebrow">WELCOME BACK</p>
          <h2>Sign in to your workspace</h2>
          <p className="login-subtitle">Use your compliance intelligence account to continue.</p>
          <form onSubmit={submit}>
            <label htmlFor="email">Work email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" required />
            <label htmlFor="password">Password</label>
            <div className="password-field"><LockKeyhole size={17} /><input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
            {error && <p className="login-error" role="alert">{error}</p>}
            <button className="login-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : <>Sign in <ArrowRight size={18} /></>}</button>
          </form>
          <div className="demo-credentials"><div><span>DEVELOPMENT DEMO</span><strong>Compliance Officer</strong><small>{demoEmail}<br />Password: {demoPassword}</small></div><button type="button" onClick={useDemoAccount}>Use demo account</button></div>
          <p className="login-footer">Development access only. Production sign-in will use your organization’s identity provider.</p>
        </div>
      </section>
    </main>
  );
}

export default Login;
