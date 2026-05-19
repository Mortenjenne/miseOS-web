import styles from './StationDetailPage.module.css';
import { useParams } from "react-router";
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import stationService from "../../services/stationService";
import StationDetail from "../../components/StationDetail/StationDetail";
import Card from '../../../../components/ui/Card/Card';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';

const StationDetailPage = () => {

    const { id } = useParams();
    const { notify } = useNotification();
    const [station, setStation] = useState(null);
    const [users, setUsers] = useState([]);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const stationData = await stationService.getById(id);
      const usersData = await stationService.getUsersByStation(id);

      setStation(stationData);
      setUsers(usersData);
    } catch (error) {
      notify("error", error.message || "Kunne ikke hente station");
    } finally {
      setIsLoading(false);
    }
  };

  fetchData();
}, [id]);

  if (isLoading || !station) {
    return (
      <div className={styles.pageContainer}>
        <p>Henter station...</p>
      </div>
    );
  }


    return(
    <div className={styles.pageContainer}>
      <PageHeader
        title="Brugerprofil"
        subtitle="Detaljer og rettigheder for brugeren"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <StationDetail station={station} users={users}>
            <Button
              variant="danger"
              name="Slet station"
              onClick={() => setShowConfirm(true)}
            />
            <div className={styles.positiveActions}>
              <Button
                variant="secondary"
                name="Rediger station"
                onClick={() => console.log('Hello world')}
              />
            </div>
          </StationDetail>
        </Card>
    </div>
    </div>
    )
};

export default StationDetailPage;