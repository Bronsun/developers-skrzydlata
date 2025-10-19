# DataTable Component

A universal, reusable table component for displaying data with built-in pagination, actions, and customizable rendering.

## Features

- ✅ **Flexible column definitions** with custom rendering
- ✅ **Row and header actions** (buttons, icons)
- ✅ **Built-in pagination** with customizable options
- ✅ **Loading and empty states**
- ✅ **TypeScript support** with generic types
- ✅ **Polish localization** for UI elements
- ✅ **Material-UI integration**
- ✅ **Responsive design**

## Basic Usage

```tsx
import { DataTable, ColumnDefinition } from '@/components/ui/DataTable';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

const columns: ColumnDefinition<User>[] = [
  {
    id: 'name',
    label: 'Nazwa',
    align: 'left',
  },
  {
    id: 'email',
    label: 'Email',
    align: 'left',
  },
  {
    id: 'role',
    label: 'Rola',
    align: 'center',
    render: (user) => (
      <Chip label={user.role} color="primary" size="small" />
    ),
  },
  {
    id: 'created_at',
    label: 'Data utworzenia',
    align: 'right',
    render: (user) => new Date(user.created_at).toLocaleDateString('pl-PL'),
  },
];

<DataTable
  title="Użytkownicy"
  data={users}
  columns={columns}
  keyField="id"
/>
```

## Props

### Core Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | ✅ | - | Table title displayed in header |
| `subtitle` | `string` | ❌ | - | Optional subtitle below title |
| `data` | `T[]` | ✅ | - | Array of data items to display |
| `columns` | `ColumnDefinition<T>[]` | ✅ | - | Column definitions |
| `keyField` | `string` | ❌ | `'id'` | Field to use as React key |

### Actions

| Prop | Type | Description |
|------|------|-------------|
| `headerActions` | `HeaderAction[]` | Buttons displayed in table header |
| `rowActions` | `ActionButton<T>[]` | Actions for each row (edit, delete, etc.) |

### Pagination

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `enablePagination` | `boolean` | `true` | Enable/disable pagination |
| `defaultRowsPerPage` | `number` | `5` | Default number of rows per page |
| `rowsPerPageOptions` | `number[]` | `[5, 10, 25, 50]` | Options for rows per page |

### Styling & Behavior

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `dense` | `boolean` | `false` | Use compact table layout |
| `sx` | `any` | - | Material-UI sx prop for styling |
| `loading` | `boolean` | `false` | Show loading state |
| `emptyMessage` | `string` | `'Brak danych do wyświetlenia'` | Message when no data |

## Column Definition

```tsx
interface ColumnDefinition<T> {
  id: string;                           // Field name or unique identifier
  label: string;                        // Column header text
  render?: (item: T) => ReactNode;      // Custom render function
  align?: 'left' | 'center' | 'right'; // Text alignment
  width?: string | number;              // Column width
  sortable?: boolean;                   // Enable sorting (future feature)
}
```

### Column Examples

```tsx
// Simple text column
{
  id: 'name',
  label: 'Nazwa',
  align: 'left',
}

// Custom rendered column
{
  id: 'status',
  label: 'Status',
  align: 'center',
  render: (item) => <StatusChip status={item.status} />,
}

// Formatted number column
{
  id: 'price',
  label: 'Cena',
  align: 'right',
  render: (item) => formatCurrency(item.price),
}

// Date column
{
  id: 'created_at',
  label: 'Data utworzenia',
  align: 'right',
  render: (item) => new Date(item.created_at).toLocaleDateString('pl-PL'),
}

// Nested property access
{
  id: 'user.profile.name',
  label: 'Nazwa profilu',
  align: 'left',
}
```

## Actions

### Header Actions

```tsx
const headerActions = [
  {
    label: 'Dodaj nowy',
    icon: <AddIcon />,
    onClick: () => navigate('/add'),
    variant: 'contained',
    color: 'primary',
  },
  {
    label: 'Eksportuj',
    icon: <DownloadIcon />,
    onClick: exportData,
    variant: 'outlined',
    color: 'secondary',
  },
];
```

### Row Actions

```tsx
const rowActions: ActionButton<User>[] = [
  {
    label: 'Edytuj',
    icon: <EditIcon />,
    onClick: (user) => navigate(`/edit/${user.id}`),
    color: 'primary',
    size: 'small',
  },
  {
    label: 'Usuń',
    icon: <DeleteIcon />,
    onClick: (user) => handleDelete(user.id),
    color: 'error',
    size: 'small',
    disabled: (user) => user.role === 'admin', // Conditional disabling
  },
];
```

## Advanced Examples

### With Loading State

```tsx
<DataTable
  title="Użytkownicy"
  data={users}
  columns={columns}
  loading={isLoading}
  renderLoadingState={() => (
    <TableRow>
      <TableCell colSpan={columns.length} align="center">
        <CircularProgress />
        <Typography>Ładowanie danych...</Typography>
      </TableCell>
    </TableRow>
  )}
/>
```

### With Custom Empty State

```tsx
<DataTable
  title="Produkty"
  data={products}
  columns={columns}
  renderEmptyState={() => (
    <TableRow>
      <TableCell colSpan={columns.length} align="center">
        <Box sx={{ py: 4 }}>
          <EmptyIcon fontSize="large" color="disabled" />
          <Typography variant="h6" color="text.secondary">
            Brak produktów
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate('/products/add')}
            sx={{ mt: 2 }}
          >
            Dodaj pierwszy produkt
          </Button>
        </Box>
      </TableCell>
    </TableRow>
  )}
/>
```

### Complex Data Example

```tsx
// For the Properties Section with projects and units
const projectColumns: ColumnDefinition<Project>[] = [
  {
    id: 'name',
    label: 'Nazwa',
    align: 'left',
  },
  {
    id: 'location',
    label: 'Lokalizacja',
    align: 'left',
  },
  {
    id: 'sales_start_date',
    label: 'Start sprzedaży',
    align: 'left',
    render: (project) => new Date(project.sales_start_date).toLocaleDateString('pl-PL'),
  },
  {
    id: 'status',
    label: 'Status',
    align: 'center',
    render: (project) => {
      const isActive = !project.sales_end_date;
      return (
        <Chip
          label={isActive ? 'Aktywna' : 'Zakończona'}
          color={isActive ? 'success' : 'default'}
          size="small"
        />
      );
    },
  },
  {
    id: 'units_count',
    label: 'Liczba nieruchomości',
    align: 'center',
    render: (project) => {
      const projectUnits = units.filter(unit => unit.project_id === project.id);
      return projectUnits.length;
    },
  },
];
```

## Migration Guide

### From Existing Table Code

**Before:**
```tsx
<TableContainer component={Paper} variant="outlined">
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>Nazwa</TableCell>
        <TableCell>Email</TableCell>
        <TableCell>Akcje</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {users.map((user) => (
        <TableRow key={user.id}>
          <TableCell>{user.name}</TableCell>
          <TableCell>{user.email}</TableCell>
          <TableCell>
            <Button onClick={() => edit(user)}>Edytuj</Button>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>
```

**After:**
```tsx
<DataTable
  title="Użytkownicy"
  data={users}
  columns={[
    { id: 'name', label: 'Nazwa' },
    { id: 'email', label: 'Email' },
  ]}
  rowActions={[
    {
      label: 'Edytuj',
      onClick: (user) => edit(user),
    },
  ]}
/>
```

## Best Practices

1. **Type Safety**: Always define proper TypeScript interfaces for your data
2. **Performance**: Use `keyField` that uniquely identifies each row
3. **Accessibility**: Provide meaningful labels for actions
4. **Consistency**: Use the same action patterns across your app
5. **Responsive**: Consider column widths and text wrapping on mobile
6. **Localization**: Use Polish labels consistent with the app

## Future Enhancements

- [ ] Sorting functionality
- [ ] Column filtering
- [ ] Row selection (checkboxes)
- [ ] Export functionality
- [ ] Column resizing
- [ ] Virtual scrolling for large datasets
- [ ] Search integration
