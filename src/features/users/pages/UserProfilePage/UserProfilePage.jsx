import styles from './UserProfilePage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import userService from '../../services/userService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Input from '../../../../components/ui/Input/Input';
import Button from '../../../../components/ui/Button/Button';
import ProfileSummary from '../../components/ProfileSummary/ProfileSummary';
import ChangeEmailForm from '../../components/ChangeEmailForm/ChangeEmailForm';
import ChangePasswordForm from '../../components/ChangePasswordForm/ChangePasswordForm';

const UserProfilePage = () => {
  const { notify } = useNotification();
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await userService.getMe();
        setProfileData(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente din profil');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleEmailUpdate = async (email) => {
    try {
      const updated = await userService.changeEmail(profileData.id, email);
      setProfileData(updated);
      notify('success', 'Din email er blevet opdateret');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere email');
    }
  };

  const handlePasswordUpdate = async (formData) => {
    try {
      await userService.changePassword(profileData.id, {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });
      notify('success', 'Din adgangskode er blevet ændret');
    } catch (error) {
      throw error; 
    }
  };

  if (isLoading || !profileData) {
    return (
      <div className={styles.pageContainer}>
        <p>Henter profil...</p>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <div className={styles.contentWrapper}>
      <PageHeader
        title="Min Profil"
        subtitle="Administrer din konto og sikkerhed"
      />

      <div className={styles.contentWrapper}>
        <ProfileSummary profileData={profileData} />

        <ChangeEmailForm onSubmit={handleEmailUpdate} currentEmail={profileData.email} />

        <ChangePasswordForm onSubmit={handlePasswordUpdate} />
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
