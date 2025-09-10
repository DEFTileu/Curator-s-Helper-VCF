import React from 'react';
import { motion } from 'framer-motion';
import { 
  Copy,
  Eye, 
  Download, 
  Database,
  Upload,
  Users,
  CheckCircle
} from 'lucide-react';

// Import images
import firstImage from '../../public/first_image.png';
import secondImage from '../../public/second_image_open_network.png';
import thirdImage from '../../public/theard_image_open_student_list.png';
import fifthImage from '../../public/fifth_image_copy_list.png';

const GuidePage: React.FC = () => {
  const steps = [
    {
      icon: Users,
      title: 'Получение списка студентов',
      description: 'Извлечение данных студентов из системы через DevTools',
      details: [
        'Откройте DevTools нажав F12 или через меню браузера',
        'Перейдите на вкладку Network (Сеть) в DevTools',
        'Откройте список студентов в системе',
        'Найдите запрос со списком студентов в Network tab',
        'Скопируйте JSON данные из ответа'
      ],
      images: [
        {
          src: firstImage,
          alt: 'Открытие DevTools',
          caption: '1. Откройте DevTools через F12 или меню браузера'
        },
        {
          src: secondImage,
          alt: 'Переход на вкладку Network',
          caption: '2. Перейдите на вкладку Network (Сеть)'
        },
        {
          src: thirdImage,
          alt: 'Открытие списка студентов',
          caption: '3. Откройте список студентов в системе'
        },
        {
          src: fifthImage,
          alt: 'Копирование списка',
          caption: '4. Скопируйте JSON данные из ответа запроса'
        }
      ]
    },
    {
      icon: Database,
      title: 'Получение JSON данных',
      description: 'Подготовьте данные контактов в формате JSON',
      details: [
        'Создайте массив объектов с полями: firstname, lastname, phoneNumber, parentPhoneNumber, username, parentEmail',
        'Убедитесь, что все поля заполнены корректно',
        'Проверьте валидность JSON формата'
      ],
      example: `[
  {
    "firstname": "Иван",
    "lastname": "Петров",
    "phoneNumber": "+7 900 123 45 67",
    "parentPhoneNumber": "+7 900 765 43 21",
    "username": "ivan.petrov@email.com",
    "parentEmail": "parent.petrov@email.com"
  }
]`
    },
    {
      icon: Upload,
      title: 'Загрузка контактов',
      description: 'Вставьте JSON в текстовое поле и загрузите',
      details: [
        'Скопируйте JSON данные в буфер обмена',
        'Вставьте их в большое текстовое поле на главной странице',
        'Введите название группы (необязательно)',
        'Нажмите кнопку "Загрузить контакты"'
      ]
    },
    {
      icon: Eye,
      title: 'Просмотр контактов',
      description: 'Изучите загруженные контакты',
      details: [
        'Контакты отображаются в виде карточек',
        'Кликните на любую карточку для детального просмотра',
        'В детальном просмотре доступна информация о студенте и родителе',
        'Используйте переключатель для просмотра данных родителей'
      ]
    },
    {
      icon: Download,
      title: 'Скачивание VCF файлов',
      description: 'Экспортируйте контакты в формате VCF',
      details: [
        'Нажмите "Сгенерировать контакты студентов" для создания файла со студентами',
        'Нажмите "Сгенерировать контакты родителей" для создания файла с родителями',
        'Файлы автоматически скачаются в папку загрузок',
        'Импортируйте VCF файлы в любое приложение контактов'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Руководство по использованию
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Пошаговая инструкция по работе с генератором VCF контактов
        </p>
      </motion.div>

      {/* Steps */}
      <div className="space-y-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
          >
            <div className="flex items-start gap-6">
              {/* Step Number & Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                  <step.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-center">
                  <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-semibold">
                    {index + 1}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  {step.description}
                </p>

                {/* Details */}
                <ul className="space-y-3 mb-6">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Images */}
                {step.images && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {step.images.map((image, imageIndex) => (
                      <div key={imageIndex} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-auto rounded-lg shadow-sm mb-3"
                        />
                        <p className="text-sm text-gray-600 text-center font-medium">
                          {image.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Example Code */}
                {step.example && (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">Пример JSON:</span>
                      <button
                        onClick={() => navigator.clipboard.writeText(step.example!)}
                        className="flex items-center gap-2 px-3 py-1 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                        Копировать
                      </button>
                    </div>
                    <pre className="text-sm text-gray-800 overflow-x-auto">
                      <code>{step.example}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Полезные советы</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">Форматирование данных:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Используйте единый формат номеров телефонов</li>
              <li>• Проверяйте корректность email адресов</li>
              <li>• Избегайте специальных символов в именах</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">Импорт контактов:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• VCF файлы поддерживаются всеми современными устройствами</li>
              <li>• Можно импортировать в Google Contacts, iCloud, Outlook</li>
              <li>• Рекомендуется создать резервную копию перед импортом</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default GuidePage;