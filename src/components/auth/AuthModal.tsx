import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Modal from '../ui/Modal';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const AuthModal: React.FC = () => {
    const { activeModal, closeModal } = useAuth();

    // Derived state
    const isOpen = activeModal === 'login' || activeModal === 'signup';
    const title = activeModal === 'login' ? 'Sign In' : 'Create Account';

    return (
        <Modal isOpen={isOpen} onClose={closeModal} title={title}>
            {activeModal === 'login' && <LoginForm />}
            {activeModal === 'signup' && <SignupForm />}
        </Modal>
    );
};

export default AuthModal;
