import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { utils, write } from 'xlsx';
import { Platform } from 'react-native';

export const exportOrdersToExcel = async (orders: any[]) => {
  try {
    // Check if sharing is available
    if (Platform.OS === 'web') {
      console.error('Sharing is not available on web');
      return;
    }

    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      console.error('Sharing is not available on this device');
      return;
    }

    // Format orders data for Excel
    const formattedOrders = orders.map(order => ({
      OrderID: order.id,
      Date: new Date(order.date).toLocaleString(),
      Customer: order.address.fullName,
      Items: order.items.length,
      Total: `$${order.total.toFixed(2)}`,
      Status: order.status,
    }));

    // Create a worksheet
    const ws = utils.json_to_sheet(formattedOrders);
    
    // Create a workbook
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'Orders');
    
    // Write to buffer
    const wbout = write(wb, { type: 'base64', bookType: 'xlsx' });
    
    // Create a temporary file
    const fileName = `orders_${new Date().getTime()}.xlsx`;
    const filePath = `${FileSystem.documentDirectory}${fileName}`;
    
    // Write to file
    await FileSystem.writeAsStringAsync(filePath, wbout, {
      encoding: FileSystem.EncodingType.Base64,
    });
    
    // Share the file
    await Sharing.shareAsync(filePath, {
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      dialogTitle: 'Export Orders',
      UTI: 'com.microsoft.excel.xlsx',
    });
  } catch (error) {
    console.error('Error exporting orders:', error);
    throw error;
  }
};