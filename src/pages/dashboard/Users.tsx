import { Typography, Box, Chip } from '@mui/material';
import { useGetUsersQuery } from '../../store/api/baseApi';
import DataTable from '../../components/common/DataTable';

const Users = () => {
    const { data: users = [], isLoading } = useGetUsersQuery();

    const columns = [
        { id: 'name', label: 'Name', minWidth: 170 },
        { id: 'email', label: 'Email', minWidth: 170 },
        { id: 'phone', label: 'Phone', minWidth: 100 },
        { id: 'company', label: 'Company', minWidth: 170, format: (val: any) => val.name },
        { id: 'website', label: 'Website', minWidth: 100 },
        {
            id: 'status',
            label: 'Status',
            minWidth: 100,
            format: (_: any, __: any) => <Chip label="Active" color="success" size="small" variant="outlined" />
        },
    ];

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Users Management
            </Typography>
            <DataTable
                columns={columns}
                rows={users}
                loading={isLoading}
            />
        </Box>
    );
};

export default Users;
