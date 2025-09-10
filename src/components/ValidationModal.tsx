import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface ValidationError {
  index: number;
  contact: any;
  errors: string[];
}

interface ValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  validContacts: any[];
  invalidContacts: ValidationError[];
  totalCount: number;
}

const ValidationModal: React.FC<ValidationModalProps> = ({
  isOpen,
  onClose,
  validContacts,
  invalidContacts,
  totalCount
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-4xl max-h-[80vh] w-full bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Результат валидации</h2>
                  <p className="text-sm text-gray-600">
                    Обработано {totalCount} записей
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Stats */}
            <div className="p-6 border-b border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold text-green-700">{validContacts.length}</div>
                    <div className="text-sm text-green-600">Успешно загружено</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl border border-red-200">
                  <XCircle className="w-8 h-8 text-red-600" />
                  <div>
                    <div className="text-2xl font-bold text-red-700">{invalidContacts.length}</div>
                    <div className="text-sm text-red-600">Ошибок валидации</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Invalid Contacts List */}
            {invalidContacts.length > 0 && (
              <div className="p-6 overflow-y-auto max-h-96">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Записи с ошибками валидации:
                </h3>
                <div className="space-y-4">
                  {invalidContacts.map((item, index) => (
                    <div key={index} className="p-4 bg-red-50 rounded-xl border border-red-200">
                      <div className="flex items-start justify-between mb-3">
                        <div className="font-medium text-red-800">
                          Запись #{item.index + 1}: {item.contact.firstname || 'Без имени'} {item.contact.lastname || ''}
                        </div>
                      </div>
                      <div className="space-y-1">
                        {item.errors.map((error, errorIndex) => (
                          <div key={errorIndex} className="text-sm text-red-700 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                            {error}
                          </div>
                        ))}
                      </div>
                      {/* Show problematic data */}
                      <details className="mt-3">
                        <summary className="text-sm text-red-600 cursor-pointer hover:text-red-700">
                          Показать данные записи
                        </summary>
                        <pre className="mt-2 p-3 bg-red-100 rounded text-xs overflow-x-auto text-red-800">
                          {JSON.stringify(item.contact, null, 2)}
                        </pre>
                      </details>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  {validContacts.length > 0 && (
                    <>Валидные контакты были успешно загружены в систему</>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ValidationModal;
