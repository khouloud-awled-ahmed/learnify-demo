import React, { useState } from 'react';
import { BarChart3, Users, BookOpen, Clock, TrendingUp, Plus, Search, CheckCircle, XCircle, AlertCircle, Award, Brain, Sparkles, MessageCircle, Target, Activity, ArrowRight, Zap } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState('employee');
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [showAIChat, setShowAIChat] = useState(false);

  const formations = [
    { id: 1, title: 'Développement PHP Avancé', category: 'Développement', level: 'Avancé', duration: '12h', enrolled: 24, completed: 18, thumbnail: '🔷' },
    { id: 2, title: 'Java Spring Framework', category: 'Développement', level: 'Intermédiaire', duration: '15h', enrolled: 31, completed: 22, thumbnail: '🟢' },
    { id: 3, title: 'Marketing Digital 2026', category: 'Marketing', level: 'Débutant', duration: '8h', enrolled: 45, completed: 38, thumbnail: '🔴' },
    { id: 4, title: 'Business 3D', category: 'Design', level: 'Intermédiaire', duration: '20h', enrolled: 12, completed: 7, thumbnail: '🟣' },
  ];

  const demandes = [
    { id: 1, employee: 'Fatima Ben Ali', formation: 'React.js Avancé', priority: 'Haute', date: '15/01/2026', status: 'pending' },
    { id: 2, employee: 'Mohamed Trabelsi', formation: 'Certification AWS', priority: 'Moyenne', date: '14/01/2026', status: 'pending' },
  ];

  const aiRecommendations = [
    { id: 1, title: 'React.js Avancé', match: 95, reason: 'Basé sur votre profil développeur', duration: '18h', thumbnail: '⚛️', trending: true },
    { id: 2, title: 'Architecture Microservices', match: 92, reason: 'Évolution de carrière', duration: '24h', thumbnail: '🏗️', trending: true },
    { id: 3, title: 'Leadership Tech', match: 88, reason: 'Préparation Team Lead', duration: '15h', thumbnail: '👔', trending: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50">
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Learnify
                </h1>
                <p className="text-xs text-gray-500">Plateforme de Formation RH</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setActiveView('employee')}
                className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
                  activeView === 'employee'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Vue Employé
              </button>
              <button
                onClick={() => setActiveView('rh')}
                className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
                  activeView === 'rh'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Vue RH
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeView === 'employee' ? (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white">
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="w-8 h-8" />
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">✨ Propulsé par l'IA</span>
              </div>
              <h1 className="text-4xl font-bold mb-2">Bonjour Ahmed ! 👋</h1>
              <p className="text-xl mb-6">Votre assistant IA a préparé un parcours personnalisé</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <Activity className="w-5 h-5 mb-2" />
                  <p className="text-3xl font-bold">3</p>
                  <p className="text-sm text-white/70">Formations en cours</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <Award className="w-5 h-5 mb-2" />
                  <p className="text-3xl font-bold">12</p>
                  <p className="text-sm text-white/70">Compétences acquises</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <Target className="w-5 h-5 mb-2" />
                  <p className="text-3xl font-bold">78%</p>
                  <p className="text-sm text-white/70">Objectif carrière</p>
                </div>
              </div>

              <button 
                onClick={() => setShowAIChat(!showAIChat)}
                className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Parler à l'Assistant IA</span>
              </button>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <Sparkles className="w-7 h-7 text-purple-600" />
                <span>Recommandations IA pour vous</span>
              </h2>

              <div className="grid grid-cols-3 gap-6">
                {aiRecommendations.map((rec) => (
                  <div key={rec.id} className="bg-white rounded-2xl shadow-lg border overflow-hidden hover:shadow-2xl transition-all">
                    {rec.trending && (
                      <div className="absolute top-4 right-4 z-10">
                        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                          <Zap className="w-3 h-3" />
                          <span>TENDANCE</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="relative h-48 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center">
                      <span className="text-7xl">{rec.thumbnail}</span>
                      <div className="absolute bottom-4 left-4 right-4 bg-white/20 backdrop-blur-md rounded-lg px-3 py-2">
                        <div className="flex justify-between text-white text-sm">
                          <span>Match IA</span>
                          <span className="text-2xl font-bold">{rec.match}%</span>
                        </div>
                        <div className="bg-white/30 rounded-full h-2 mt-2">
                          <div className="bg-white h-2 rounded-full" style={{width: `${rec.match}%`}}></div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{rec.title}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                        <Clock className="w-4 h-4" />
                        <span>{rec.duration}</span>
                      </div>
                      
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4">
                        <div className="flex items-start space-x-2">
                          <Brain className="w-5 h-5 text-purple-600 flex-shrink-0" />
                          <p className="text-sm text-purple-800">{rec.reason}</p>
                        </div>
                      </div>

                      <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2">
                        <span>Commencer</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section Proposer une Formation */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Proposer une Formation</h3>
                  <p className="text-gray-600">Vous avez besoin d'une formation spécifique ? Faites une demande !</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Type de formation souhaitée *
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: React.js, Marketing Digital, Excel..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Justification / Pourquoi cette formation ? *
                  </label>
                  <textarea
                    placeholder="Expliquez pourquoi cette formation est importante pour votre poste ou votre évolution..."
                    rows="4"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Priorité
                    </label>
                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                      <option>Basse</option>
                      <option>Moyenne</option>
                      <option>Haute</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Date souhaitée (optionnel)
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg">
                  <span>Envoyer ma Demande</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  💡 <strong>Info :</strong> Votre demande sera examinée par le service RH qui vous répondra sous 48h.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex border-b">
              <button
                onClick={() => setSelectedTab('dashboard')}
                className={`px-4 py-3 font-medium border-b-2 ${
                  selectedTab === 'dashboard' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setSelectedTab('formations')}
                className={`px-4 py-3 font-medium border-b-2 ${
                  selectedTab === 'formations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'
                }`}
              >
                Formations
              </button>
              <button
                onClick={() => setSelectedTab('demandes')}
                className={`px-4 py-3 font-medium border-b-2 ${
                  selectedTab === 'demandes' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'
                }`}
              >
                Demandes (2)
              </button>
            </div>

            {selectedTab === 'dashboard' && (
              <div className="grid grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <BookOpen className="w-8 h-8 text-blue-500 mb-2" />
                  <p className="text-gray-500 text-sm">Formations Actives</p>
                  <p className="text-3xl font-bold">24</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <Users className="w-8 h-8 text-green-500 mb-2" />
                  <p className="text-gray-500 text-sm">Employés Inscrits</p>
                  <p className="text-3xl font-bold">156</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <CheckCircle className="w-8 h-8 text-purple-500 mb-2" />
                  <p className="text-gray-500 text-sm">Taux Complétion</p>
                  <p className="text-3xl font-bold">73%</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <AlertCircle className="w-8 h-8 text-orange-500 mb-2" />
                  <p className="text-gray-500 text-sm">Demandes</p>
                  <p className="text-3xl font-bold">8</p>
                </div>
              </div>
            )}

            {selectedTab === 'formations' && (
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b flex justify-between">
                  <h3 className="text-lg font-semibold">Gestion des Formations</h3>
                  <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
                    <Plus className="w-5 h-5" />
                    <span>Nouvelle Formation</span>
                  </button>
                </div>
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600">Formation</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600">Catégorie</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600">Inscrits</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {formations.map((f) => (
                      <tr key={f.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{f.thumbnail}</span>
                            <span className="font-semibold">{f.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">{f.category}</td>
                        <td className="px-6 py-4 font-semibold text-blue-600">{f.enrolled}</td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 font-medium">Modifier</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selectedTab === 'demandes' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow">
                  <div className="p-6 border-b">
                    <h3 className="text-lg font-semibold">Demandes de Formation</h3>
                  </div>
                  {demandes.map((d) => (
                    <div key={d.id} className="p-6 border-b hover:bg-gray-50">
                      <div className="flex justify-between">
                        <div>
                          <h4 className="font-semibold">{d.employee}</h4>
                          <p className="text-gray-700">{d.formation}</p>
                          <p className="text-sm text-gray-500">{d.date}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg">Approuver</button>
                          <button className="px-4 py-2 bg-red-600 text-white rounded-lg">Refuser</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Section Création IA */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Création de Formation Assistée par IA</h3>
                      <p className="text-gray-600 mb-6">L'IA génère automatiquement le contenu pédagogique</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700">Génération automatique du plan de cours</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700">Création de quiz intelligents basés sur le contenu</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700">Suggestions de ressources complémentaires</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700">Adaptation du niveau selon le public cible</span>
                        </div>
                      </div>

                      <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg">
                        <Sparkles className="w-5 h-5" />
                        <span>Créer une Formation avec l'IA</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showAIChat && (
        <div className="fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl border z-50">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex items-center justify-between rounded-t-2xl">
            <div className="flex items-center space-x-2 text-white">
              <Brain className="w-6 h-6" />
              <h3 className="font-bold">Assistant IA</h3>
            </div>
            <button onClick={() => setShowAIChat(false)} className="text-white">
              <XCircle className="w-5 h-5" />
            </button>
          </div>
          <div className="h-96 p-4 bg-gray-50">
            <div className="bg-white border p-3 rounded-2xl mb-4">
              <p className="text-sm">👋 Bonjour ! Comment puis-je vous aider ?</p>
            </div>
          </div>
          <div className="p-4 border-t">
            <input
              type="text"
              placeholder="Posez votre question..."
              className="w-full px-4 py-2 border rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
