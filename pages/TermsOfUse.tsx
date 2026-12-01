import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const TermsOfUse: React.FC = () => {
  return (
    <main id="conteudo-principal" className="pt-32 pb-20 container mx-auto px-6 min-h-screen bg-pearl">
      <SEO
        title="Termos de Uso"
        path="/termos"
        description="Leia os Termos de Uso do site Fabrício Magioli Imóveis (CRECI-RJ 106924): regras de navegação, informações de anúncios, propriedade intelectual e foro."
      />
      <h1 className="text-4xl md:text-5xl font-serif text-navy mb-8">Termos de Uso</h1>
      <div className="bg-white p-8 md:p-12 shadow-lg rounded-sm border border-gray-100 max-w-none text-navy space-y-6 leading-relaxed">
        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">1. Aceitação dos Termos</h2>
          <p>
            Ao acessar e utilizar o site{' '}
            <a href="https://www.fabriciomagioli.com.br" className="text-royal underline hover:text-navy">
              www.fabriciomagioli.com.br
            </a>
            , de titularidade de <strong>Fabrício Magioli</strong> (Corretor de Imóveis inscrito no{' '}
            <strong>CRECI-RJ 106924</strong>), você concorda integralmente com estes Termos de Uso e com a nossa{' '}
            <Link to="/politica-de-privacidade" className="text-royal underline hover:text-navy">
              Política de Privacidade
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">2. Finalidade do Site e Informações dos Imóveis</h2>
          <p className="mb-3">
            Este site tem caráter informativo e consultivo para apresentação de oportunidades imobiliárias no Estado do Rio de Janeiro, agendamento de visitas e simulação inicial de financiamento.
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              Valores, condições de financiamento, uso de FGTS, subsídios habitacionais e disponibilidade das unidades podem sofrer alterações sem aviso prévio por parte das construtoras, proprietários ou instituições financeiras.
            </li>
            <li>
              Imagens, perspectivas artísticas e metragens têm caráter ilustrativo e devem ser confirmadas na documentação oficial do empreendimento ou do imóvel antes da assinatura de qualquer contrato.
            </li>
            <li>
              A aprovação de crédito imobiliário e a composição de renda familiar (a partir de R$ 2.000) estão sujeitas à análise da instituição financeira e às regras vigentes do programa habitacional aplicável.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">3. Uso Adequado da Plataforma</h2>
          <p className="mb-2">O usuário compromete-se a utilizar o site de boa-fé, abstendo-se de:</p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Fornecer dados falsos, de terceiros sem autorização ou enviar mensagens automatizadas (spam) nos formulários de contato, agendamento ou newsletter;</li>
            <li>Tentar acessar áreas restritas (como o painel de gestão), contornar controles de segurança ou comprometer a disponibilidade do site;</li>
            <li>Copiar, redistribuir ou explorar comercialmente conteúdos, textos, marcas ou fotografias do site sem autorização prévia por escrito.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">4. Propriedade Intelectual</h2>
          <p>
            Todo o conteúdo autoral exibido neste site — incluindo textos, identidade visual, estrutura de navegação e materiais institucionais — pertence a Fabrício Magioli ou a seus respectivos parceiros e construtoras, sendo protegido pela legislação brasileira de direitos autorais e propriedade industrial.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">5. Links Externos e Atendimento via WhatsApp</h2>
          <p>
            O site disponibiliza links diretos para canais externos, como <strong>WhatsApp</strong>, <strong>Instagram</strong> e <strong>Facebook</strong>. Ao acessar serviços de terceiros, aplicam-se também os respectivos termos e políticas de privacidade dessas plataformas.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">6. Privacidade e Proteção de Dados (LGPD)</h2>
          <p>
            O tratamento de dados pessoais coletados nos formulários do site segue estritamente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD), conforme detalhado na{' '}
            <Link to="/politica-de-privacidade" className="text-royal underline hover:text-navy">
              Política de Privacidade
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">7. Alterações, Legislação Aplicável e Foro</h2>
          <p className="mb-3">
            Estes Termos de Uso podem ser atualizados periodicamente para refletir melhorias do site ou exigências legais, passando a vigorar a partir de sua publicação nesta página.
          </p>
          <p>
            Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o{' '}
            <strong>Foro da Comarca da Capital do Estado do Rio de Janeiro – RJ</strong> para dirimir eventuais controvérsias oriundas do uso deste site, ressalvado o foro de domicílio do consumidor quando aplicável nos termos do Código de Defesa do Consumidor.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-gold-dark mb-3">8. Contato</h2>
          <p>
            Em caso de dúvidas sobre estes Termos, entre em contato pelo e-mail{' '}
            <a href="mailto:magiolifabricio@gmail.com" className="text-royal underline hover:text-navy">
              magiolifabricio@gmail.com
            </a>{' '}
            ou pela página de{' '}
            <Link to="/contato" className="text-royal underline hover:text-navy">
              Contato
            </Link>
            .
          </p>
        </section>

        <p className="pt-4 text-sm text-gray-600 border-t border-gray-100">
          Última atualização: Dezembro de 2026 • Fabrício Magioli — CRECI-RJ 106924.
        </p>
      </div>
    </main>
  );
};

export default TermsOfUse;
