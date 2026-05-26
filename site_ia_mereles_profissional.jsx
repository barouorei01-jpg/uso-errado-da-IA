export default function IAMerelesSite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HERO */}
        <section className="bg-gradient-to-r from-purple-700 to-blue-500 text-white rounded-3xl p-10 shadow-2xl text-center">
          <h1 className="text-5xl font-bold mb-4">🤖 Uso Errado da Inteligência Artificial</h1>
          <p className="text-2xl font-light">Autor: Mereles</p>
          <p className="mt-4 text-lg opacity-90">Tecnologia, Ética e Responsabilidade</p>
        </section>

        {/* INTRO */}
        <section className="bg-white rounded-3xl shadow-xl p-8 border-l-8 border-purple-600">
          <h2 className="text-3xl font-bold text-purple-700 mb-6">📖 Introdução</h2>

          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              A Inteligência Artificial (IA) está cada vez mais presente no cotidiano das pessoas.
              Ela pode ajudar em estudos, trabalhos, pesquisas, medicina, segurança e até na criação
              de novas tecnologias.
            </p>

            <p>
              Porém, quando utilizada de maneira incorreta, a IA pode trazer consequências negativas
              para a sociedade, como fake news, dependência tecnológica e invasão de privacidade.
            </p>

            <p>
              Muitas pessoas utilizam ferramentas de IA sem verificar se as informações são verdadeiras,
              o que pode gerar desinformação e prejudicar a confiança nas notícias compartilhadas.
            </p>
          </div>
        </section>

        {/* IMAGES */}
        <section>
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-3xl p-6 shadow-xl mb-6">
            <h2 className="text-3xl font-bold">🖼️ Imagens e Exemplos Visuais</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
                className="h-64 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-2xl font-bold text-purple-700 mb-2">🤖 Inteligência Artificial</h3>
                <p className="text-gray-600">
                  A IA está presente em aplicativos, redes sociais e sistemas modernos.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200&auto=format&fit=crop"
                className="h-64 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-2xl font-bold text-pink-600 mb-2">🚨 Fake News</h3>
                <p className="text-gray-600">
                  A IA pode ser usada para criar conteúdos falsos extremamente realistas.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                className="h-64 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-2xl font-bold text-green-600 mb-2">📚 IA na Educação</h3>
                <p className="text-gray-600">
                  A IA pode ajudar nos estudos, mas também prejudicar o aprendizado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section className="bg-white rounded-3xl shadow-2xl p-8 overflow-auto">
          <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
            📊 Tabela de Análise da Informação
          </h2>

          <table className="w-full border-collapse overflow-hidden rounded-2xl">
            <thead>
              <tr className="bg-gradient-to-r from-purple-700 to-indigo-600 text-white text-left">
                <th className="p-4">🔎 Fonte</th>
                <th className="p-4">🌎 Região</th>
                <th className="p-4">📝 Tom</th>
                <th className="p-4">🎯 Foco</th>
                <th className="p-4">💬 Comentários</th>
              </tr>
            </thead>

            <tbody>
              <tr className="bg-slate-50 border-b">
                <td className="p-4">Redes Sociais</td>
                <td className="p-4">Nacional</td>
                <td className="p-4">Emocional</td>
                <td className="p-4">Pessoa</td>
                <td className="p-4">Informações rápidas, porém nem sempre verificadas.</td>
              </tr>

              <tr className="bg-white border-b">
                <td className="p-4">Sites de Notícias</td>
                <td className="p-4">Nacional</td>
                <td className="p-4">Técnico</td>
                <td className="p-4">Números</td>
                <td className="p-4">Costumam apresentar dados e estatísticas.</td>
              </tr>

              <tr className="bg-slate-50 border-b">
                <td className="p-4">Vídeos Gerados por IA</td>
                <td className="p-4">Local/Nacional</td>
                <td className="p-4">Urgente</td>
                <td className="p-4">Culpa</td>
                <td className="p-4">Podem manipular informações e causar desinformação.</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* PROBLEMS */}
        <section className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-8 shadow-2xl text-white">
          <h2 className="text-4xl font-bold mb-8">⚠️ Principais Problemas</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">🚨 Fake News</h3>
              <p>Conteúdos falsos podem se espalhar rapidamente na internet.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">🔒 Privacidade</h3>
              <p>Ferramentas podem coletar dados pessoais sem autorização.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">💡 Dependência</h3>
              <p>O uso excessivo da IA pode diminuir a criatividade humana.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">🎓 Educação</h3>
              <p>Copiar respostas prontas impede o aprendizado verdadeiro.</p>
            </div>
          </div>
        </section>

        {/* QUESTIONS */}
        <section className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-4xl font-bold text-orange-500 mb-8 text-center">
            ❓ Perguntas para Reflexão
          </h2>

          <div className="space-y-5">
            <div className="bg-orange-100 p-5 rounded-2xl text-lg shadow-md">
              1. Quais são os principais riscos do uso irresponsável da IA?
            </div>

            <div className="bg-yellow-100 p-5 rounded-2xl text-lg shadow-md">
              2. Como a IA pode prejudicar o aprendizado escolar?
            </div>

            <div className="bg-red-100 p-5 rounded-2xl text-lg shadow-md">
              3. Como utilizar a Inteligência Artificial de forma ética?
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-3xl p-8 shadow-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">🏁 Conclusão</h2>

          <p className="text-lg leading-relaxed max-w-4xl mx-auto">
            A Inteligência Artificial é uma ferramenta poderosa, mas precisa ser utilizada
            com responsabilidade. O equilíbrio entre tecnologia e ética é essencial para
            garantir um futuro mais seguro e inteligente para todos.
          </p>

          <div className="mt-6 text-sm opacity-80">
            Site desenvolvido por Mereles ✨
          </div>
        </footer>
      </div>
    </div>
  )
}
