'use client';

import React from 'react';
import {
  TextField,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  FormControl,
  FormLabel,
  FormHelperText,
  Grid
} from '@mui/material';
import { FormFieldConfig } from '@/config/propertyFormFields';

interface DynamicFieldProps {
  field: FormFieldConfig;
  value: any;
  onChange: (field: string, value: any) => void;
  onCheckboxChange?: (field: string, option: string, checked: boolean) => void;
  options?: { value: string; label: string }[];
  error?: string;
  touched?: boolean;
}

export default function DynamicField({ 
  field, 
  value, 
  onChange, 
  onCheckboxChange, 
  options,
  error,
  touched
}: DynamicFieldProps) {
  const handleChange = (newValue: any) => {
    onChange(field.name, newValue);
  };

  const handleCheckboxGroupChange = (option: string, checked: boolean) => {
    if (onCheckboxChange) {
      onCheckboxChange(field.name, option, checked);
    }
  };

  const fieldOptions = options || field.options || [];
  const hasError = Boolean(error && touched);
  const helperText = hasError ? error : field.helperText;

  const renderField = () => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
      case 'url':
        return (
          <TextField
            fullWidth
            label={field.label}
            type={field.type}
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={field.placeholder}
            helperText={helperText}
            required={field.required}
            disabled={field.disabled}
            error={hasError}
            name={field.name}
          />
        );

      case 'number':
        return (
          <TextField
            fullWidth
            label={field.label}
            type="number"
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={field.placeholder}
            helperText={helperText}
            required={field.required}
            disabled={field.disabled}
            error={hasError}
            name={field.name}
            inputProps={{
              min: field.min,
              max: field.max,
              step: field.step
            }}
          />
        );

      case 'textarea':
        return (
          <TextField
            fullWidth
            label={field.label}
            multiline
            rows={3}
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={field.placeholder}
            helperText={helperText}
            required={field.required}
            disabled={field.disabled}
            error={hasError}
            name={field.name}
          />
        );

      case 'select':
        return (
          <TextField
            fullWidth
            label={field.label}
            select
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            helperText={helperText}
            required={field.required}
            disabled={field.disabled}
            error={hasError}
            name={field.name}
          >
            {!field.required && (
              <MenuItem value="">Nie wybrano</MenuItem>
            )}
            {fieldOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        );

      case 'date':
        return (
          <TextField
            fullWidth
            label={field.label}
            type="date"
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            helperText={helperText}
            required={field.required}
            disabled={field.disabled}
            error={hasError}
            name={field.name}
            InputLabelProps={{ shrink: true }}
          />
        );

      case 'checkbox':
        return (
          <FormControlLabel
            control={
              <Checkbox
                checked={value || false}
                onChange={(e) => handleChange(e.target.checked)}
                disabled={field.disabled}
              />
            }
            label={field.label}
          />
        );

      case 'multiselect':
        return (
          <FormControl component="fieldset" fullWidth error={hasError}>
            <FormLabel component="legend" sx={{ mb: 1, color: hasError ? 'error.main' : 'text.primary', fontWeight: 'medium' }}>
              {field.label}
              {field.required && ' *'}
            </FormLabel>
            <FormGroup>
              {fieldOptions.map((option) => (
                <FormControlLabel
                  key={option.value}
                  control={
                    <Checkbox
                      checked={(value || []).includes(option.value)}
                      onChange={(e) => handleCheckboxGroupChange(option.value, e.target.checked)}
                      disabled={field.disabled}
                    />
                  }
                  label={option.label}
                />
              ))}
            </FormGroup>
            {hasError && (
              <FormHelperText>{error}</FormHelperText>
            )}
          </FormControl>
        );

      default:
        return (
          <TextField
            fullWidth
            label={field.label}
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={field.placeholder}
            helperText={helperText}
            required={field.required}
            disabled={field.disabled}
            error={hasError}
            name={field.name}
          />
        );
    }
  };

  const gridSize = field.gridSize || { xs: 12 };

  return (
    <Grid item xs={gridSize.xs || 12} md={gridSize.md || gridSize.xs || 12}>
      {renderField()}
    </Grid>
  );
}
