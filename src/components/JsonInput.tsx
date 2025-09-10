import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { useContacts } from '../contexts/ContactsContext';
import ValidationModal from './ValidationModal';

interface ValidationError {
  index: number;
  contact: any;
  errors: string[];
}

const JsonInput: React.FC = () => {
  const { setContacts, groupName, setGroupName } = useContacts();
  const [jsonInput, setJsonInput] = useState('');
  const [parseError, setParseError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [validationResults, setValidationResults] = useState<{
    validContacts: any[];
    invalidContacts: ValidationError[];
    totalCount: number;
  }>({ validContacts: [], invalidContacts: [], totalCount: 0 });

  const validateContact = (contact: any): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];

    // Проверяем обязательные поля
    if (!contact.firstname || typeof contact.firstname !== 'string') {
      errors.push('Отсутствует или некорректное поле "firstname"');
    }
    if (!contact.lastname || typeof contact.lastname !== 'string') {
      errors.push('Отсутствует или некорректное поле "lastname"');
    }
    if (!contact.phoneNumber || typeof contact.phoneNumber !== 'string') {
      errors.push('Отсутствует или некорректное поле "phoneNumber"');
    }
    if (!contact.parentPhoneNumber || typeof contact.parentPhoneNumber !== 'string') {
      errors.push('Отсутствует или некорректное поле "parentPhoneNumber"');
    }
    if (!contact.username || typeof contact.username !== 'string') {
      errors.push('Отсутствует или некорректное поле "username"');
    }

    // parentEmail может быть null, но если есть, то должен быть строкой
    if (contact.parentEmail !== null && typeof contact.parentEmail !== 'string') {
      errors.push('Некорректное поле "parentEmail" (должно быть строкой или null)');
    }

    // profilePhotoUrl может быть null, но если есть, то должен быть строкой
    if (contact.profilePhotoUrl !== null && typeof contact.profilePhotoUrl !== 'string') {
      errors.push('Некорректное поле "profilePhotoUrl" (должно быть строкой или null)');
    }

    return { isValid: errors.length === 0, errors };
  };

  const handleLoadContacts = async () => {
    if (!jsonInput.trim()) {
      setParseError('Введите JSON данные');
      return;
    }

    setIsLoading(true);
    setParseError('');

    try {
      const parsed = JSON.parse(jsonInput);
      
      if (!Array.isArray(parsed)) {
        setParseError('JSON должен быть массивом объектов');
        return;
      }

      const validContacts: any[] = [];
      const invalidContacts: ValidationError[] = [];

      // Валидируем каждый контакт
      parsed.forEach((contact: any, index: number) => {
        const { isValid, errors } = validateContact(contact, index);

        if (isValid) {
          // Приводим данные к нужному формату
          validContacts.push({
            firstname: contact.firstname,
            lastname: contact.lastname,
            phoneNumber: contact.phoneNumber,
            parentPhoneNumber: contact.parentPhoneNumber,
            username: contact.username,
            profilePhotoUrl: contact.profilePhotoUrl || '',
            parentEmail: contact.parentEmail || ''
          });
        } else {
          invalidContacts.push({
            index,
            contact,
            errors
          });
        }
      });

      // Сохраняем результаты валидации
      setValidationResults({
        validContacts,
        invalidContacts,
        totalCount: parsed.length
      });

      // Устанавливаем валидные контакты
      setContacts(validContacts);

      if (invalidContacts.length > 0) {
        // Показываем модалку с результатами валидации
        setShowValidationModal(true);
        setParseError(`Загружено ${validContacts.length} из ${parsed.length} контактов. Нажмите для просмотра ошибок.`);
      } else {
        setParseError(`Успешно загружено ${validContacts.length} контактов`);
      }

    } catch (error) {
      setParseError('Некорректный JSON формат');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Загрузка контактов</h2>

        {/* JSON Input */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              JSON данные контактов
            </label>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder={`[
  {
    "firstname": "Иван",
    "lastname": "Петров",
    "phoneNumber": "+7 900 123 45 67",
    "parentPhoneNumber": "+7 900 765 43 21",
    "username": "ivan.petrov@email.com",
    "parentEmail": "parent.petrov@email.com"
  }
]`}
              className="w-full h-48 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm transition-all"
            />
          </div>

          {/* Group Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название группы (необязательно)
            </label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="инфомат-1 | Жаннұр тобы ⭐️"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Error/Success Message */}
          {parseError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer ${
                parseError.includes('Загружено') || parseError.includes('Успешно')
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
              onClick={() => {
                if (parseError.includes('Нажмите для просмотра ошибок')) {
                  setShowValidationModal(true);
                }
              }}
            >
              {parseError.includes('Загружено') || parseError.includes('Успешно') ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <span className="text-sm font-medium">{parseError}</span>
            </motion.div>
          )}

          {/* Load Button */}
          <button
            onClick={handleLoadContacts}
            disabled={isLoading}
            className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Upload className="w-5 h-5" />
            )}
            {isLoading ? 'Загрузка...' : 'Загрузить контакты'}
          </button>
        </div>
      </motion.div>

      {/* Validation Modal */}
      <ValidationModal
        isOpen={showValidationModal}
        onClose={() => setShowValidationModal(false)}
        validContacts={validationResults.validContacts}
        invalidContacts={validationResults.invalidContacts}
        totalCount={validationResults.totalCount}
      />
    </>
  );
};

export default JsonInput;

