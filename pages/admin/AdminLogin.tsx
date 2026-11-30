import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Loader2,
  KeyRound,
} from 'lucide-react';
import {
  clearAdminBrowserSession,
  markAdminBrowserSession,
  supabase,
} from '../../src/lib/supabase';
import { useAuth } from '../../src/contexts/AuthContext';

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const { session, isAdmin, needsMfa, loading, refreshAuth, signOut } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [mfaCode, setMfaCode] = useState('');
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [step, setStep] = useState<'credentials' | 'mfa'>('credentials');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number>(0);
  const [mfaFailedAttempts, setMfaFailedAttempts] = useState(0);
  const [mfaLockedUntil, setMfaLockedUntil] = useState<number>(0);

  useEffect(() => {
    if (!loading && session && isAdmin && !needsMfa) {
      navigate('/gestao', { replace: true });
    } else if (!loading && session && needsMfa) {
      setStep('mfa');
      supabase.auth.mfa.listFactors().then(({ data }) => {
        const verified = data?.totp?.find((f) => f.status === 'verified');
        if (verified) setMfaFactorId(verified.id);
      });
    }
  }, [loading, session, isAdmin, needsMfa, navigate]);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const now = Date.now();
    if (lockedUntil > now) {
      const remaining = Math.ceil((lockedUntil - now) / 1000);
      setErrorMessage(`Muitas tentativas. Aguarde ${remaining}s para tentar novamente.`);
      return;
    }

    if (!email.trim() || !password) {
      setErrorMessage('Informe e-mail e senha.');
      return;
    }

    setSubmitting(true);
    try {
      // Marca o cookie volátil antes do signInWithPassword para evitar corrida com onAuthStateChange
      markAdminBrowserSession();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        clearAdminBrowserSession();
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        if (nextAttempts >= MAX_ATTEMPTS) {
          setLockedUntil(Date.now() + LOCKOUT_MS);
          setFailedAttempts(0);
          setErrorMessage('Muitas tentativas inválidas. Aguarde 60 segundos.');
        } else {
          setErrorMessage('E-mail ou senha inválidos.');
        }
        return;
      }

      setFailedAttempts(0);

      // Verifica se 2FA (TOTP) está ativo para esta conta
      const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (aalData?.nextLevel === 'aal2' && aalData?.currentLevel !== 'aal2') {
        const { data: factors } = await supabase.auth.mfa.listFactors();
        const verified = factors?.totp?.find((f) => f.status === 'verified');
        if (verified) {
          setMfaFactorId(verified.id);
          setStep('mfa');
          return;
        }
      }

      markAdminBrowserSession();
      await refreshAuth();
      navigate('/gestao', { replace: true });
    } catch {
      clearAdminBrowserSession();
      setErrorMessage('Erro ao conectar ao servidor de autenticação.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const now = Date.now();
    if (mfaLockedUntil > now) {
      const remaining = Math.ceil((mfaLockedUntil - now) / 1000);
      setErrorMessage(`Muitas tentativas de 2FA. Aguarde ${remaining}s para tentar novamente.`);
      return;
    }

    const cleanCode = mfaCode.replace(/\D/g, '');
    if (cleanCode.length !== 6) {
      setErrorMessage('Digite o código de 6 dígitos do aplicativo autenticador.');
      return;
    }

    setSubmitting(true);
    try {
      let factorId = mfaFactorId;
      if (!factorId) {
        const { data: factors } = await supabase.auth.mfa.listFactors();
        factorId = factors?.totp?.find((f) => f.status === 'verified')?.id ?? null;
      }

      if (!factorId) {
        setErrorMessage('Fator 2FA não encontrado. Faça login novamente.');
        setStep('credentials');
        return;
      }

      const { data: challengeData, error: challengeErr } = await supabase.auth.mfa.challenge({
        factorId,
      });

      if (challengeErr || !challengeData) {
        setErrorMessage('Não foi possível iniciar a verificação 2FA. Tente novamente.');
        return;
      }

      const { error: verifyErr } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challengeData.id,
        code: cleanCode,
      });

      if (verifyErr) {
        const nextMfaAttempts = mfaFailedAttempts + 1;
        setMfaFailedAttempts(nextMfaAttempts);
        if (nextMfaAttempts >= MAX_ATTEMPTS) {
          setMfaLockedUntil(Date.now() + LOCKOUT_MS);
          setMfaFailedAttempts(0);
          setErrorMessage('Muitas tentativas de código 2FA inválidas. Aguarde 60 segundos.');
        } else {
          setErrorMessage('Código inválido ou expirado. Confira no Google Authenticator.');
        }
        return;
      }

      setMfaFailedAttempts(0);
      markAdminBrowserSession();
      await refreshAuth();
      navigate('/gestao', { replace: true });
    } catch {
      setErrorMessage('Erro ao verificar código 2FA.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelMfa = async () => {
    await signOut();
    setMfaCode('');
    setMfaFactorId(null);
    setErrorMessage('');
    setStep('credentials');
  };

  return (
    <div className="min-h-screen bg-dot-grid flex flex-col justify-between p-4 sm:p-6 font-sans text-navy antialiased selection:bg-gold/25 selection:text-navy">
      <Helmet>
        <title>Acesso Restrito | Gestão Fabrício Magioli</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Barra superior minimalista (Lei de Jakob: âncora da marca à esquerda + badge de contexto à direita) */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pt-2">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-navy to-[#1A3350] flex items-center justify-center shadow-sm border border-gold/25">
            <span className="font-serif text-gold font-bold text-sm tracking-tight">FM</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-base sm:text-lg tracking-wide text-navy leading-none">
              Fabrício <span className="text-gold-dark">Magioli</span>
            </span>
            <span className="text-[10px] text-gray-600 uppercase tracking-[0.18em] mt-0.5">
              Imóveis e Oportunidades
            </span>
          </div>
        </Link>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy text-white text-[11px] font-semibold tracking-wider uppercase shadow-sm">
          <ShieldCheck className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          Painel de Gestão
        </span>
      </header>

      {/* Container Central */}
      <main id="conteudo-principal" className="w-full max-w-[448px] mx-auto my-10">
        {/* Indicador em pílulas das etapas de autenticação */}
        <div className="flex justify-center mb-6">
          <div
            aria-label="Etapas de autenticação"
            className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white border border-navy/10 shadow-sm"
          >
            <div
              aria-current={step === 'credentials' ? 'step' : undefined}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                step === 'credentials'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  step === 'credentials'
                    ? 'bg-gold text-navy'
                    : 'bg-pearl text-gray-600'
                }`}
              >
                1
              </span>
              Credenciais
            </div>

            <div
              aria-current={step === 'mfa' ? 'step' : undefined}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                step === 'mfa'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  step === 'mfa'
                    ? 'bg-gold text-navy'
                    : 'bg-pearl text-gray-600'
                }`}
              >
                2
              </span>
              Verificação 2FA
            </div>
          </div>
        </div>

        {/* Card Flutuante Principal (Soft Bento) */}
        <div className="bg-white rounded-[28px] border border-navy/10 shadow-[0_24px_60px_-15px_rgba(13,27,42,0.10)] p-7 sm:p-9">
          {/* Cabeçalho do Card */}
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">
              {step === 'mfa' ? (
                <>
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  Autenticação em 2 Etapas
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Acesso Seguro
                </>
              )}
            </span>
            <h1 className="font-serif text-2xl sm:text-[28px] font-bold tracking-tight text-navy mt-1.5 leading-tight">
              {step === 'mfa' ? 'Confirme seu código' : 'Entre na sua conta'}
            </h1>
            <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">
              {step === 'mfa'
                ? 'Digite o código de 6 dígitos gerado pelo Google Authenticator ou Authy.'
                : 'Use suas credenciais de administrador para gerenciar imóveis, leads e filtros.'}
            </p>
          </div>

          {/* Feedback de Erro */}
          {errorMessage && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 p-3.5 rounded-2xl border bg-red-50/90 border-red-200 text-red-800 text-xs font-medium"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Etapa 1: E-mail e Senha */}
          {step === 'credentials' ? (
            <form onSubmit={handleCredentialsSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold text-navy mb-1.5"
                >
                  E-mail
                </label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-dark transition-colors pointer-events-none">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@dominio.com"
                    disabled={submitting}
                    className="w-full h-12 pl-10 pr-4 rounded-2xl bg-pearl/80 border border-gray-200 text-sm text-navy placeholder:text-gray-400 outline-none transition-all focus:bg-white focus:border-gold-dark focus:ring-4 focus:ring-gold/20 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-navy mb-1.5"
                >
                  Senha
                </label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-dark transition-colors pointer-events-none">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={submitting}
                    className="w-full h-12 pl-10 pr-12 rounded-2xl bg-pearl/80 border border-gray-200 text-sm text-navy placeholder:text-gray-400 outline-none transition-all focus:bg-white focus:border-gold-dark focus:ring-4 focus:ring-gold/20 disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-xl text-gray-500 hover:text-navy hover:bg-pearl transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 mt-2 rounded-2xl bg-gradient-to-r from-navy to-[#19324D] text-white text-sm font-bold tracking-tight shadow-[0_12px_26px_-6px_rgba(13,27,42,0.45)] hover:shadow-[0_16px_32px_-6px_rgba(13,27,42,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-gold" aria-hidden="true" />
                    <span>Verificando acesso...</span>
                  </>
                ) : (
                  <>
                    <span>Entrar no painel</span>
                    <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Etapa 2: Código 2FA (TOTP) */
            <form onSubmit={handleMfaSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="admin-mfa-code"
                  className="block text-xs font-semibold text-navy mb-1.5"
                >
                  Código de 6 dígitos
                </label>
                <input
                  id="admin-mfa-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  autoFocus
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  disabled={submitting}
                  className="w-full h-14 px-4 rounded-2xl bg-pearl/80 border border-gray-200 text-center text-2xl tracking-[0.45em] font-bold text-navy placeholder:text-gray-300 outline-none transition-all focus:bg-white focus:border-gold-dark focus:ring-4 focus:ring-gold/20 disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || mfaCode.length !== 6}
                className="w-full h-12 rounded-2xl bg-gradient-to-r from-navy to-[#19324D] text-white text-sm font-bold tracking-tight shadow-[0_12px_26px_-6px_rgba(13,27,42,0.45)] hover:shadow-[0_16px_32px_-6px_rgba(13,27,42,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-gold" aria-hidden="true" />
                    <span>Validando código...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>Confirmar e entrar</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCancelMfa}
                className="w-full h-11 rounded-2xl bg-white border border-gray-200 text-navy text-xs font-semibold hover:bg-pearl transition-colors"
              >
                Voltar e usar outra conta
              </button>
            </form>
          )}

          {/* Nota de segurança da sessão (pílula suave em fundo pearl) */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-[11px] text-gray-600 text-center leading-relaxed bg-pearl/80 rounded-2xl px-3.5 py-2.5 border border-gray-200/70">
              Por segurança, sua sessão fica restrita a esta guia e é encerrada automaticamente ao fechar a guia ou o navegador.
            </p>
          </div>
        </div>

        {/* Link discreto de retorno ao site */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/80 hover:text-gold-dark transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Voltar ao site público
          </Link>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center pb-2">
        <p className="text-[11px] text-gray-500">
          © {new Date().getFullYear()} Fabrício Magioli Imóveis • CRECI-RJ 106924
        </p>
      </footer>
    </div>
  );
};

export default AdminLogin;
