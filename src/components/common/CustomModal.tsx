import { Modal, Box, Typography, IconButton, Fade, Backdrop } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface CustomModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    width?: number | string;
}

const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: 2,
    outline: 'none',
};

const CustomModal = ({ open, onClose, title, children, width = 400 }: CustomModalProps) => {
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={open}
            onClose={onClose}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
                backdrop: {
                    timeout: 500,
                },
            }}
        >
            <Fade in={open}>
                <Box sx={{ ...style, width }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography id="transition-modal-title" variant="h6" component="h2" fontWeight="bold">
                            {title}
                        </Typography>
                        <IconButton onClick={onClose} size="small">
                            <CloseIcon />
                        </IconButton>
                    </Box>
                    <Box id="transition-modal-description">
                        {children}
                    </Box>
                </Box>
            </Fade>
        </Modal>
    );
};

export default CustomModal;
