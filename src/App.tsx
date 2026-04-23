import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Login from './components/Login';
import Shell from './components/Shell';
import Overview from './components/Overview';
import CategoryDetail from './components/CategoryDetail';
import SupplierDetail from './components/SupplierDetail';
import ItemDetail from './components/ItemDetail';
import DataQuality from './components/DataQuality';

type ViewType = 'main' | 'category' | 'supplier' | 'item' | 'governance';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>('main');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleCategoryDetail = (id: string) => {
    setSelectedId(id);
    setActiveView('category');
  };

  const handleSupplierDetail = (id: string) => {
    setSelectedId(id);
    setActiveView('supplier');
  };

  const handleItemDetail = (id: string) => {
    setSelectedId(id);
    setActiveView('item');
  };

  const handleBackToCockpit = () => {
    setActiveView('main');
    setSelectedId(null);
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <Shell activeView={activeView} onViewChange={(view) => {
      setActiveView(view);
      setSelectedId(null);
    }}>
      <AnimatePresence mode="wait">
        {activeView === 'main' && (
          <Overview key="overview" onCategoryDetail={handleCategoryDetail} />
        )}
        
        {activeView === 'category' && selectedId && (
          <CategoryDetail key="cat-detail" id={selectedId} onBack={handleBackToCockpit} />
        )}

        {activeView === 'supplier' && (
          selectedId ? (
            <SupplierDetail key="sup-detail" id={selectedId} onBack={() => setSelectedId(null)} />
          ) : (
            <div key="sup-list" className="p-8">
              {/* Fallback to simple list if no ID but in supplier view */}
              <div className="flex flex-col gap-4">
                 <h2 className="text-2xl font-display font-bold mb-4">Strategic Suppliers</h2>
                 <div className="grid grid-cols-2 gap-6">
                    {['s1', 's2', 's3'].map(id => (
                      <div key={id} onClick={() => handleSupplierDetail(id)} className="oc-card p-6 cursor-pointer hover:border-oc-blue">
                         <p className="text-lg font-bold">Supplier {id}</p>
                         <p className="text-sm text-slate-400">Civil Scope • Click to review exposure</p>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          )
        )}

        {activeView === 'item' && selectedId && (
          <ItemDetail key="item-detail" id={selectedId} onBack={handleBackToCockpit} />
        )}

        {activeView === 'governance' && (
          <DataQuality key="governance" />
        )}
      </AnimatePresence>
    </Shell>
  );
}
