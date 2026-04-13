import { useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Box, Button, Checkbox, TextField, FormControlLabel } from '@mui/material';
import PropTypes from "prop-types";

export const FormFromColumns = ({ columns, onSubmit, onCancel }) => {
  const defaultValues = useMemo(
    () =>
      columns
        .map(({ type, field }) => ({
          [field]: {
            string: '',
            boolean: false,
          }[type],
        }))
        .reduce((acc, curr) => {
          const [[key, val]] = Object.entries(curr);
          acc[key] = val;
          return acc;
        }, {}),
    [columns]
  );

  const {
    register,
    handleSubmit,
    control,
  } = useForm({ defaultValues });

  return (
    <Box mb={5} p={2}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {columns
          .sort((a, b) => -1 * a.type.localeCompare(b.type))
          .map((column) => {
            switch (column.type) {
              case 'boolean':
                return (
                  <FormControlLabel
                    key={column.field}
                    control={
                      <Controller
                        name={column.field}
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            {...field}
                            checked={field.value}
                            sx={{ml:1}}
                            onChange={(e) => field.onChange(e.target.checked)}
                          />
                        )}
                      />
                    }
                    label={column.headerName}
                  />
                );
              case 'string':
              default:
                return (
                  <TextField
                    sx={{ m: 1 }}
                    key={column.field}
                    name={column.field}
                    label={column.headerName}
                    inputProps={register(column.field)}
                  />
                );
            }
          })}
        <br />
        <Button variant="contained" type="submit">
          Submit
        </Button>
        <Button variant="outlined" onClick={onCancel} sx={{ ml: 2 }}>
          Cancel
        </Button>
      </form>
    </Box>
  );
};

FormFromColumns.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.object),
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
}