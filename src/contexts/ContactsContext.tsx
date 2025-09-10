import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ContactData {
  firstname: string;
  lastname: string;
  phoneNumber: string;
  parentPhoneNumber: string;
  username: string;
  profilePhotoUrl: string;
  parentEmail: string;
}

interface ContactsContextType {
  contacts: ContactData[];
  setContacts: (contacts: ContactData[]) => void;
  groupName: string;
  setGroupName: (name: string) => void;
  selectedContact: ContactData | null;
  setSelectedContact: (contact: ContactData | null) => void;
  isParentView: boolean;
  setIsParentView: (isParent: boolean) => void;
}

const ContactsContext = createContext<ContactsContextType | undefined>(undefined);

export const useContacts = () => {
  const context = useContext(ContactsContext);
  if (context === undefined) {
    throw new Error('useContacts must be used within a ContactsProvider');
  }
  return context;
};

interface ContactsProviderProps {
  children: ReactNode;
}

export const ContactsProvider: React.FC<ContactsProviderProps> = ({ children }) => {
  const [contacts, setContacts] = useState<ContactData[]>([]);
  const [groupName, setGroupName] = useState('');
  const [selectedContact, setSelectedContact] = useState<ContactData | null>(null);
  const [isParentView, setIsParentView] = useState(false);

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        setContacts,
        groupName,
        setGroupName,
        selectedContact,
        setSelectedContact,
        isParentView,
        setIsParentView,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
};