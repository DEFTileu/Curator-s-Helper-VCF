import { motion, AnimatePresence } from 'framer-motion';
import { useContacts } from '../contexts/ContactsContext';
import ContactCard from '../components/ContactCard';
import ContactDetail from '../components/ContactDetail';
import JsonInput from '../components/JsonInput';
import DownloadButtons from '../components/DownloadButtons';

const ContactsPage: React.FC = () => {
  const { contacts, selectedContact } = useContacts();

  return (
    <div className="space-y-8">
      {/* JSON Input Section */}
      <JsonInput />

      {/* Contact Detail Modal */}
      <AnimatePresence>
        {selectedContact && <ContactDetail />}
      </AnimatePresence>

      {/* Contacts Grid */}
      {contacts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Контакты ({contacts.length})
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact, index) => (
              <ContactCard key={index} contact={contact} index={index} />
            ))}
          </div>

          {/* Download Buttons */}
          <DownloadButtons />
        </motion.div>
      )}

      {/* Empty State */}
      {contacts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">Контакты не загружены</div>
          <div className="text-gray-500">Вставьте JSON данные и нажмите "Загрузить контакты"</div>
        </div>
      )}
    </div>
  );
};

export default ContactsPage;