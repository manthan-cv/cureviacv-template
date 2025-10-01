<script setup>
import { computed, ref } from "vue";
import UFormField from "./UFormField.vue";

const props = defineProps(["question", "modelValue", "required"]);
const emit = defineEmits(["update:modelValue"]);

const modelValue = computed(() => props.modelValue || []);
const fileInputRef = ref(null);

const acceptedTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/tiff",
  "text/csv",
  "text/plain",
];

async function saveFilesToIndexedDB(questionId, files) {
  try {
    // For now, we'll use localStorage as a fallback since IndexedDB might not be available
    localStorage.setItem(`files_${questionId}`, JSON.stringify(files));
  } catch (e) {
    console.error("Failed to save files to storage", e);
  }
}

async function loadFilesFromIndexedDB(questionId) {
  try {
    const stored = localStorage.getItem(`files_${questionId}`);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load files from storage", e);
    return [];
  }
}

async function handleFileChange(e) {
  const selectedFile = e.target.files[0];
  if (!selectedFile) return;

  if (!acceptedTypes.includes(selectedFile.type)) {
    alert("File type not allowed.");
    fileInputRef.value.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    // Strip the prefix (e.g., "data:image/png;base64,")
    const base64Data = reader.result.split(",")[1];

    const fileData = {
      name: selectedFile.name,
      type: selectedFile.type,
      size: selectedFile.size,
      data: base64Data,
    };
    const updatedFiles = [fileData];
    await saveFilesToIndexedDB(props.question.id, updatedFiles);
    emit("update:modelValue", updatedFiles);
  };
  reader.readAsDataURL(selectedFile);
}

async function removeFile(index) {
  if (!modelValue.value) return;
  const updatedFiles = [...modelValue.value];
  updatedFiles.splice(index, 1);
  await saveFilesToIndexedDB(props.question.id, updatedFiles);
  emit("update:modelValue", updatedFiles);
  if (fileInputRef.value) {
    fileInputRef.value.value = "";
  }
}

function triggerFileInput() {
  fileInputRef.value?.click();
}
</script>

<template>
  <UFormField
    :label="question?.text"
    :for-id="question?.id"
    :required="required"
    :isPHI="question?.isPHI"
  >
    <div>
      <input
        ref="fileInputRef"
        type="file"
        :id="question.id"
        @change="handleFileChange"
        class="file-input-hidden"
        :accept="acceptedTypes.join(',')"
      />

      <div class="file-upload-trigger" @click="triggerFileInput">
        <div class="upload-content">
          <svg
            class="upload-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            ></path>
          </svg>
          <span class="upload-text">Select File To Upload</span>
        </div>
      </div>

      <div v-if="modelValue?.length" class="file-list">
        <div class="file-item" v-for="(file, index) in modelValue" :key="index">
          <span class="file-name"
            ><b class="file-icon">📎</b> {{ file.name }}</span
          >
          <button @click="removeFile(index)" class="remove-button">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              width="16"
              height="16"
              stroke-width="2"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </UFormField>
</template>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.file-input-hidden {
  position: absolute !important;
  left: -9999px !important;
  opacity: 0 !important;
  pointer-events: none !important;
  width: 0 !important;
  height: 0 !important;
  overflow: hidden !important;
}

.file-upload-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-sm;
  border: 1px solid $neutral-300;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-lg;
  background-color: $neutral-200;
  cursor: pointer;

  .upload-content {
    display: flex;
    align-items: center;
    gap: $spacing-sm;

    .upload-icon {
      width: 16px;
      height: 16px;
      color: $neutral-500;
    }

    .upload-text {
      font-size: $font-size-sm;
      color: $neutral-600;
    }
  }
}

.file-list {
  margin-top: $spacing-sm;
  font-size: $font-size-sm;
  color: $neutral-500;

  .file-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $spacing-sm;
    border: 1px solid $neutral-300;
    padding: $spacing-sm $spacing-md;
    border-radius: $border-radius-lg;
    background-color: $neutral-200;
    margin-bottom: $spacing-xs;

    .file-name {
      color: $neutral-800;

      .file-icon {
        margin-right: $spacing-sm;
      }
    }

    .remove-button {
      background: none;
      border: none;
      cursor: pointer;
      color: $error-color;

      &:hover {
        color: color.adjust($error-color, $lightness: -10%);
      }
    }
  }
}
</style>
