import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {windowWidth} from '../constants/loginStyle';

// File type icons (replace with your actual PNG images)
const VideoIcon = require('../../assets/video-icon-white.png');
const AudioIcon = require('../../assets/audio-icon-white2.png');
const PdfIcon = require('../../assets/pdf-icon-white.png');
const ImageIcon = require('../../assets/image-flatlist.png');
const DefaultIcon = require('../../assets/file-icon.png');

// Function to get the appropriate icon based on file name extension
const getFileIcon = fileName => {
  let iconSource = DefaultIcon; // Default fallback icon
  if (
    fileName.endsWith('.mp4') ||
    fileName.endsWith('.mov') ||
    fileName.endsWith('.avi') ||
    fileName.endsWith('.mkv') ||
    fileName.endsWith('.flv') ||
    fileName.endsWith('.wmv') ||
    fileName.endsWith('.3gp')
  ) {
    iconSource = VideoIcon;
  } else if (
    fileName.endsWith('.mp3') ||
    fileName.endsWith('.ogg') ||
    fileName.endsWith('.wav') ||
    fileName.endsWith('.aac') ||
    fileName.endsWith('.flac') ||
    fileName.endsWith('.aiff') ||
    fileName.endsWith('.wma') ||
    fileName.endsWith('.alac') ||
    fileName.endsWith('.pcm') ||
    fileName.endsWith('.amr') ||
    fileName.endsWith('.dsd') ||
    fileName.endsWith('.m4a')
  ) {
    iconSource = AudioIcon;
  } else if (
    fileName.endsWith('.pdf') ||
    fileName.endsWith('.doc') ||
    fileName.endsWith('.docx') ||
    fileName.endsWith('.xls') ||
    fileName.endsWith('.xlsx') ||
    fileName.endsWith('.csv') ||
    fileName.endsWith('.txt') ||
    fileName.endsWith('.ppt')
  ) {
    iconSource = PdfIcon;
  } else if (
    fileName.endsWith('.jpeg') ||
    fileName.endsWith('.jpg') ||
    fileName.endsWith('.gif') ||
    fileName.endsWith('.png')
  ) {
    iconSource = ImageIcon;
  }
  return iconSource;
};

const FlatListComponent = ({
  isSelectedFile,
  setSelectedFile,
  recordingPath,
  setRecordingPath,
}) => {
  // Process recordingPath into the expected file object format
  const recordingFile =
    recordingPath && typeof recordingPath === 'string'
      ? [
          {
            name: recordingPath.split('/').pop() || 'unknown_file', // Fallback if split fails
            size: 0, // Size unknown from log, setting to 0 as placeholder
            status: 'completed', // Assuming recording is completed
            path: recordingPath,
          },
        ]
      : [];

  // Combine recordingFile with isSelectedFile (if it exists)
  const combinedData = isSelectedFile
    ? [...isSelectedFile, ...recordingFile]
    : recordingFile;

  // Function to remove item from the list
  const removeItem = indexToRemove => {
    const itemToRemove = combinedData[indexToRemove];

    if (itemToRemove?.path === recordingPath && setRecordingPath) {
      // If the removed item is the recordingPath, clear it
      setRecordingPath(null);
    } else if (setSelectedFile) {
      // If it's from isSelectedFile, update that array
      const updatedFiles = isSelectedFile.filter(
        (_, index) => index !== indexToRemove - (recordingFile.length ? 1 : 0),
      );
      setSelectedFile(updatedFiles);
    } else {
      console.warn('No setter function provided to remove item');
    }
  };

  return (
    <FlatList
      data={combinedData}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({item, index}) => (
        <View style={styles.itemContainer}>
          {/* File Icon */}
          <Image source={getFileIcon(item.name)} style={styles.fileIcon} />

          {/* File Details */}
          <View style={styles.fileDetails}>
            <Text style={styles.fileName}>
              {item.name.length > 25
                ? `${item.name.substring(item.name.length - 25)}`
                : item.name}
            </Text>
            <Text style={styles.fileSize}>
              {(item.size / (1024 * 1024)).toFixed(2)} MB
            </Text>

            {/* Upload Progress & Status */}
            {item.status === 'uploading' && (
              <View style={styles.progressBar}>
                <View
                  style={[styles.progressFill, {width: `${item.progress}%`}]}
                />
              </View>
            )}
            {item.status === 'failed' && (
              <View style={styles.failedContainer}>
                <Text style={styles.failedText}>Upload failed!</Text>
                <TouchableOpacity >
                  <Text style={styles.retryText}>Try again</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Cross Icon */}
          <TouchableOpacity
            style={styles.crossIconContainer}
            onPress={() => removeItem(index)}>
            <Text style={styles.crossIcon}>✕</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
};

export default FlatListComponent;

// Styles (unchanged)
const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#1c1c1e',
    width: windowWidth / 1.12,
    marginVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#545458A6',
    justifyContent: 'space-between',
    alignSelf: 'center',
    zIndex: 10,
  },
  fileIcon: {
    width: 20,
    height: 20,
    marginRight: 20,
    resizeMode: 'contain',
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
  },
  fileSize: {
    color: '#ccc',
    fontSize: 12,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 5,
  },
  progressFill: {
    height: 4,
    backgroundColor: 'green',
  },
  failedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  failedText: {
    color: 'red',
    fontSize: 12,
    marginRight: 10,
  },
  retryText: {
    color: '#00f',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  crossIconContainer: {
    padding: 5,
    marginLeft: 10,
  },
  crossIcon: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
