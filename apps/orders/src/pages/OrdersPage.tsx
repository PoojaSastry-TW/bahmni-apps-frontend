import {
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Loading,
  SortableDataTable,
  Search,
} from '@bahmni/design-system';
import { useTranslation } from '@bahmni/services';
import React, { useState } from 'react';
import { OrdersHeader } from '../components/ordersHeader/OrdersHeader';
import { useOrdersConfig } from '../hooks/useOrdersConfig';
import styles from './styles/OrdersPage.module.scss';

export const OrdersPage: React.FC = () => {
  const { t } = useTranslation();
  const { tabs, isLoading, error } = useOrdersConfig();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const headers = [
    { key: 'patientName', header: 'Patient Name' },
    { key: 'identifier', header: 'Patient Identifier' },
    { key: 'ordersPending', header: 'Orders Pending and Names' },
    { key: 'priority', header: 'Priority' },
    { key: 'status', header: 'Status' },
    { key: 'dateTime', header: 'Date and Time' },
    { key: 'owner', header: 'Owner' },
  ];

  const dummyRows = [
    {
      id: '1',
      patientName: 'John Doe',
      identifier: 'GAN123456',
      ordersPending: 'Blood Test, X-Ray',
      priority: 'High',
      status: 'Pending',
      dateTime: '2026-01-23 10:30 AM',
      owner: 'Lab Technician',
    },
    {
      id: '2',
      patientName: 'Jane Smith',
      identifier: 'GAN789012',
      ordersPending: 'MRI Scan',
      priority: 'Medium',
      status: 'In Progress',
      dateTime: '2026-01-23 11:15 AM',
      owner: 'Radiology',
    },
    {
      id: '3',
      patientName: 'Robert Brown',
      identifier: 'GAN345678',
      ordersPending: 'CT Scan, Blood Test',
      priority: 'Low',
      status: 'Completed',
      dateTime: '2026-01-22 02:45 PM',
      owner: 'Nurse',
    },
  ];

  if (isLoading) {
    return <Loading />;
  }
  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorMessage}>
          {t('ERROR_LOADING_ORDERS_CONFIG')}: {error.message}
        </div>
      </div>
    );
  }
  return (
    <div className={styles.pageContainer}>
      <OrdersHeader />
      <div className={styles.contentContainer}>
        <div className={styles.ordersContainer}>
          <Tabs
            selectedIndex={selectedIndex}
            onChange={(evt) => setSelectedIndex(evt.selectedIndex)}
          >
            <TabList aria-label="Orders tabs" className={styles.tabList}>
              {tabs.map((tab) => (
                <Tab key={tab.id}>
                  {t(tab.translationKey) || tab.display} (0)
                </Tab>
              ))}
            </TabList>
            <TabPanels>
              {tabs.map((tab) => (
                <TabPanel key={tab.id}>
                  <div className={styles.tabContent}>
                    <div className={styles.searchContainer}>
                      <Search
                        placeholder="Search by Patient Name, Identifier, Provider or Owner"
                        labelText="Search orders"
                        closeButtonLabelText="Clear search input"
                        size="md"
                        onChange={() => {}}
                      />
                    </div>
                    <div className={styles.ordersTable}>
                      <SortableDataTable
                        headers={headers}
                        rows={dummyRows}
                        ariaLabel={`${tab.display} orders`}
                        className={styles.ordersDataTable}
                      />
                    </div>
                  </div>
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>
        </div>
      </div>
    </div>
  );
};
