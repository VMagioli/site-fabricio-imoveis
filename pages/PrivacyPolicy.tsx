import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const PrivacyPolicy: React.FC = () => {
  return (
    <main id="conteudo-principal" className="pt-32 pb-20 container mx-auto px-6 min-h-screen bg-pearl">
      <SEO
        title="Política de Privacidade"
        path="/politica-de-privacidade"
        description="Conheça a Política de Privacidade de Fabrício Magioli Imóveis (CRECI-RJ 106924) em conformidade com a LGPD (Lei nº 13.709/2018)."
      />
      <h1 className="text-4xl md:text-5xl font-serif text-navy mb-8">Política de Privacidade</h1>
      <div className="bg-white p-8 md:p-12 shadow-lg rounded-sm border border-gray-100 max-w-none text-navy leading-relaxed">
        <h2 className="text-2xl font-serif text-gold-dark mt-2 mb-4">1. Controlador e Compromisso LGPD</h2>
        <p className="mb-4">
          Esta Política de Privacidade descreve como <strong>Fabrício Magioli</strong> (Corretor de Imóveis inscrito no{' '}
          <strong>CRECI-RJ 106924</strong>, atuando no Rio de Janeiro – RJ), controlador dos dados pessoais tratados neste site, coleta, utiliza e protege suas informações nos termos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
        </p>
        <p className="mb-4">
          Ao navegar em{' '}
          <a href="https://www.fabriciomagioli.com.br" className="text-royal underline hover:text-navy">
            www.fabriciomagioli.com.br
          </a>
          , você também concorda com os nossos{' '}
          <Link to="/termos" className="text-royal underline hover:text-navy">
            Termos de Uso
          </Link>
          .
        </p>

        <h2 className="text-2xl font-serif text-gold-dark mt-8 mb-4">2. Dados Pessoais Coletados</h2>
        <p className="mb-2">Coletamos apenas os dados fornecidos voluntariamente por você nos formulários do site:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li><strong>Agendamento de visita (ficha do imóvel):</strong> nome completo, telefone ou e-mail, mensagem opcional e identificação do imóvel de interesse;</li>
          <li><strong>Formulário de contato:</strong> nome, telefone, tipo de imóvel pretendido e mensagem opcional (encaminhados diretamente ao WhatsApp);</li>
          <li><strong>Newsletter:</strong> endereço de e-mail para recebimento de lançamentos e oportunidades imobiliárias.</li>
        </ul>

        <h2 className="text-2xl font-serif text-gold-dark mt-8 mb-4">3. Finalidade e Base Legal</h2>
        <p className="mb-2">Seus dados pessoais são tratados com base no seu consentimento e na execução de procedimentos preliminares ao atendimento solicitado, exclusivamente para:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Responder dúvidas, simular financiamento e agendar visitas a imóveis;</li>
          <li>Enviar informações sobre lançamentos e oportunidades quando você se inscrever na newsletter;</li>
          <li>Cumprir obrigações legais ou regulatórias aplicáveis à intermediação imobiliária.</li>
        </ul>

        <h2 className="text-2xl font-serif text-gold-dark mt-8 mb-4">4. Cookies, Armazenamento e Métricas</h2>
        <p className="mb-4">
          O site público não utiliza cookies publicitários de terceiros. Eventuais ferramentas de medição de audiência (como Google Analytics 4, quando ativas) coletam dados estatísticos agregados de navegação para melhoria da experiência e desempenho das páginas. O acesso à área administrativa utiliza exclusivamente armazenamento temporário de sessão no navegador.
        </p>

        <h2 className="text-2xl font-serif text-gold-dark mt-8 mb-4">5. Compartilhamento e Segurança</h2>
        <p className="mb-4">
          Seus dados pessoais não são vendidos nem compartilhados com terceiros para fins comerciais, salvo obrigação legal ou quando estritamente necessários para a prestação do atendimento solicitado por você:
        </p>
        <ul className="list-disc pl-6 mb-4 space-y-1.5">
          <li>
            <strong>WhatsApp (Meta):</strong> quando você opta por iniciar ou concluir o contato pelo WhatsApp nos formulários do site, os dados preenchidos são encaminhados diretamente à conversa com o corretor.
          </li>
          <li>
            <strong>Infraestrutura de armazenamento (Supabase):</strong> os dados enviados no agendamento de visitas e na newsletter são armazenados em banco de dados protegido com criptografia em trânsito (HTTPS), políticas de segurança em nível de linha (RLS) e acesso autenticado com 2FA restrito ao administrador.
          </li>
        </ul>
        <p className="mb-4">
          Mantemos os dados apenas pelo tempo necessário para prestar o atendimento ou até que você solicite sua exclusão.
        </p>

        <h2 className="text-2xl font-serif text-gold-dark mt-8 mb-4">6. Direitos do Titular (Art. 18 da LGPD)</h2>
        <p className="mb-4">
          Você pode, a qualquer momento, solicitar confirmação de tratamento, acesso, correção, revogação de consentimento ou exclusão definitiva dos seus dados pessoais enviando solicitação para{' '}
          <a href="mailto:magiolifabricio@gmail.com" className="text-royal underline hover:text-navy">
            magiolifabricio@gmail.com
          </a>{' '}
          ou pelo WhatsApp <a href="tel:+5521990132992" className="text-royal underline hover:text-navy">(21) 99013-2992</a>.
        </p>

        <h2 className="text-2xl font-serif text-gold-dark mt-8 mb-4">7. Legislação Aplicável e Foro</h2>
        <p className="mb-4">
          Esta Política é regida pela legislação brasileira, em especial pela Lei nº 13.709/2018 (LGPD). Fica eleito o{' '}
          <strong>Foro da Comarca da Capital do Estado do Rio de Janeiro – RJ</strong> para dirimir eventuais questões decorrentes deste documento, ressalvado o foro legal do consumidor quando aplicável.
        </p>

        <p className="mt-8 pt-4 border-t border-gray-100 text-sm text-gray-600">
          Última atualização: Dezembro de 2026 • Fabrício Magioli — CRECI-RJ 106924.
        </p>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
