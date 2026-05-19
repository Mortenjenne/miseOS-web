import styles from './StationDetailPage.module.css';
import { useLocation } from "react-router";
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import stationService from "../../services/stationService";
import StationDetail from "../../components/StationDetail/StationDetail";
import Card from '../../../../components/ui/Card/Card';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import { useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';

const StationDetailPage = () => {

    const location = useLocation();
    const { notify } = useNotification();
    const [station, setStation] = useState(null);
    const [users, setUsers] = useState([]);
    const [showConfirm, setShowConfirm] = useState(false);

    return(
    <div className={styles.pageContainer}>
      <PageHeader
        title="Brugerprofil"
        subtitle="Detaljer og rettigheder for brugeren"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <StationDetail station={station}>
            <Button
              variant="danger"
              name="Slet station"
              onClick={() => setShowConfirm(true)}
            />
            <div className={styles.positiveActions}>
              <Button
                variant="secondary"
                name="Rediger station"
                onClick={}
              />
            </div>
          </StationDetail>
        </Card>
    </div>
    </div>
    )
};

export default StationDetailPage;