import { useEffect, useState } from "react";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { useSnackbar } from "notistack";
import { useQueryClient } from "react-query";
import PropTypes from "prop-types";
import {
  Box,
  IconButton,
  CircularProgress,
  SvgIcon,
  Button,
  Select,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import { Modal } from "../modal/Modal";
import {
  useAddresses,
  useCities,
  useCountries,
  useStates,
} from "../../services/api/address.service";
import { useStyles } from "./AddressModal.styles";
import { EditIcon, PlusIcon } from "../../assets/icons";

const defaultAddressValues = {
  id: "",
  name: "",
  is_default: true,
  fields: {
    country_code: "AF",
    admin_area: "BDS",
    name_line: "",
    organization_name_line: "",
    sub_admin_area: "",
    locality: "",
    postal_code: "",
    thoroughfare: "",
    premise: "",
    sub_premise: "",
  },
};

export const AddressModal = ({ isOpen, onClose, onSelect }) => {
  const classes = useStyles();
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressFields, setAddressFields] = useState(defaultAddressValues);
  const { enqueueSnackbar } = useSnackbar();
  const {
    updatePostalAddress,
    // readPostalAddresses,
    addPostalAddress,
    // deletePostalAddress,
  } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (err) => enqueueSnackbar(err, { variant: "error" }),
  });
  useEffect(() => {
    if (isOpen) {
      onSelect(null);
    }
  }, [isOpen]);
  const [isRequestLoading, setIsRequestLoading] = useState(false);
  const queryClient = useQueryClient();
  // const { data: addresses, isLoading } = useQuery("user-addresses", readPostalAddresses);
  const { addresses, isLoading: areAddressesLoading } = useAddresses({
    onSuccess: (data) => {
      if (data.length === 0) {
        setIsEditingAddress(true);
      }
    },
  });
  const { countries, isLoading: areCountriesLoading } = useCountries();
  const { states, isLoading: areStatesLoading } = useStates(
    addressFields?.fields?.country_code
  );
  const { cities, isLoading: areCitiesLoading } = useCities(
    addressFields?.fields?.country_code,
    addressFields?.fields?.admin_area
  );

  const handleAddAddress = () => {
    setSelectedAddressId(null);
    setIsEditingAddress(true);
  };

  const handleAddressInput = ({ target: { value, name } }) => {
    setAddressFields((prev) => ({
      ...prev,
      fields: { ...prev.fields, [name]: value },
    }));
  };

  const handleAddressSave = async () => {
    setIsRequestLoading(true);
    if (isEditingAddress && selectedAddressId) {
      await updatePostalAddress(addressFields);
    } else {
      await addPostalAddress(addressFields);
    }
    setIsEditingAddress(false);
    setAddressFields(defaultAddressValues);
    queryClient.invalidateQueries("user-addresses");
    setIsRequestLoading(false);
  };

  // const cancelAddressEdit = () => {
  //   setIsEditingAddress(false);
  //   setAddressFields(defaultAddressValues);
  // };

  const startEditing = (id) => () => {
    const currentAddress = addresses?.find((address) => address.id === id);
    if (currentAddress) {
      setAddressFields(currentAddress);
      setIsEditingAddress(true);
    }
  };

  // const deleteAddress = (id) => async () => {
  //   setIsRequestLoading(true);
  //   await deletePostalAddress(id);
  //   queryClient.invalidateQueries("user-addresses");
  //   setSelectedAddressId(null);
  //   setIsRequestLoading(false);
  // };

  const handleCancelAddressEdit = () => {
    setSelectedAddressId(null);
    setIsEditingAddress(false);
  };

  // const handleCloseAndReset = () => {
  //   setSelectedAddressId(null);
  //   setIsEditingAddress(false);
  //   onClose();
  // };

  const isLoading =
    areCountriesLoading ||
    areStatesLoading ||
    areCitiesLoading ||
    isRequestLoading;

  return (
    <Modal
      title={<>{isLoading && <CircularProgress ml={2} />}Select Address </>}
      isOpen={isOpen}
      onClose={onClose}
    >
      {!areAddressesLoading &&
        addresses.length === 0 &&
        "(You don't have any addresses, please add a new address below)"}
      {isEditingAddress && (
        <Grid container mt={1} flexWrap="wrap" spacing={2}>
          <Grid item sm={6}>
            <TextField
              label="Address Name"
              inputProps={{
                name: "name",
                onChange: ({ target: { value } }) =>
                  setAddressFields((prev) => ({ ...prev, name: value })),
                value: addressFields?.name,
              }}
            />
          </Grid>
          <Grid item sm={6}>
            <TextField
              label="[Organization name]"
              inputProps={{
                name: "organization_name_line",
                value: addressFields?.fields?.organization_name_line,
                onChange: handleAddressInput,
              }}
            />
          </Grid>
          <Grid item sm={12}>
            <TextField
              label="Full recipient name"
              fullWidth
              inputProps={{
                name: "name_line",
                onChange: handleAddressInput,
                value: addressFields?.fields?.name_line,
              }}
            />
          </Grid>
          <Grid item sm={6}>
            <TextField
              label="Street"
              inputProps={{
                name: "thoroughfare",
                onChange: handleAddressInput,
                value: addressFields?.fields?.thoroughfare,
              }}
            />
          </Grid>
          <Grid item sm={6}>
            <TextField
              label="Apt No."
              inputProps={{
                name: "premise",
                onChange: handleAddressInput,
                value: addressFields?.fields?.premise,
              }}
            />
          </Grid>
          <Grid item sm={6}>
            <FormControl fullWidth>
              <InputLabel
                sx={{ color: "common.black" }}
                id="demo-simple-select-label"
              >
                Country
              </InputLabel>
              <Select
                value={addressFields?.fields?.country_code}
                label="Country"
                onChange={handleAddressInput}
                name="country_code"
              >
                {countries?.map(({ isoCode, name }) => (
                  <MenuItem key={isoCode} value={isoCode}>
                    <Typography variant="body1" color="common.black">
                      {name}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item sm={6}>
            <FormControl fullWidth>
              <InputLabel
                sx={{ color: "common.black" }}
                id="demo-simple-select-label"
              >
                State
              </InputLabel>
              <Select
                value={addressFields?.fields?.admin_area}
                label="State"
                onChange={handleAddressInput}
                name="admin_area"
              >
                {states?.map(({ isoCode, name }) => (
                  <MenuItem key={isoCode} value={isoCode}>
                    <Typography variant="body1" color="common.black">
                      {name}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item sm={6}>
            <FormControl fullWidth>
              <InputLabel
                sx={{ color: "common.black" }}
                id="demo-simple-select-label"
              >
                City
              </InputLabel>
              <Select
                value={addressFields?.fields?.locality}
                label="City"
                onChange={handleAddressInput}
                name="locality"
              >
                {cities?.map(({ name }) => (
                  <MenuItem key={name} value={name}>
                    <Typography variant="body1" color="common.black">
                      {name}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item sm={6}>
            <TextField
              label="Postal Code"
              inputProps={{
                name: "postal_code",
                onChange: handleAddressInput,
                value: addressFields?.fields?.postal_code,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="primary" onClick={handleAddressSave}>
              Save
            </Button>
            <Button
              variant="wire-primary"
              sx={{ ml: 2 }}
              onClick={handleCancelAddressEdit}
            >
              Cancel
            </Button>
          </Grid>
        </Grid>
      )}
      {addresses &&
        !isEditingAddress &&
        addresses?.map((address) => (
          <Box
            elevation={3}
            key={address.id}
            className={`${classes.addressBox} ${
              selectedAddressId === address.id ? classes.selectedAddress : ""
            }`}
            onClick={() => setSelectedAddressId(address.id)}
          >
            <Typography variant="caption">{address.name}</Typography>
            <Typography variant="body2" color="common.black">
              {[
                address.fields.thoroughfare,
                address.fields.premise,
                address.fields.postal_code,
                address.fields.locality,
                address.fields.admin_area,
                address.fields.country_code,
                address.fields.name_line,
                address.fields.organization_name_line
                  ? `(${address.fields.organization_name_line})`
                  : null,
              ]
                .filter(Boolean)
                .join(", ")}
            </Typography>
            <div className={classes.sidePanel}>
              <IconButton onClick={startEditing(address.id)}>
                <SvgIcon component={EditIcon} />
              </IconButton>
              {/* <IconButton onClick={deleteAddress(address.id)}>
                <SvgIcon component={TrashIcon} />
              </IconButton> */}
            </div>
          </Box>
        ))}
      <Box mb={3} display="flex" justifyContent="center">
        {!isEditingAddress && (
          <IconButton onClick={handleAddAddress} variant="primary">
            <SvgIcon component={PlusIcon} />
          </IconButton>
        )}
      </Box>
      {!isEditingAddress && (
        <Button variant="primary" onClick={() => onSelect(selectedAddressId)}>
          Continue
        </Button>
      )}
    </Modal>
  );
};

AddressModal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  onSelect: PropTypes.func,
};

AddressModal.defaultProps = {
  isOpen: false,
  onClose: () => {},
  onSelect: () => {},
};
