const { supabase, supabaseUrl } = require('./supabaseClient');

const bucketName = process.env.SUPABASE_STORAGE_BUCKET || 'gallery';
const bucket = supabase.storage.from(bucketName);

const uploadObject = async (path, file, contentType) => {
    const { error } = await bucket.upload(path, file, {
        contentType,
        upsert: false
    });
    if (error) throw error;
    return bucket.getPublicUrl(path).data.publicUrl;
};

const deleteObject = async (path) => {
    const { error } = await bucket.remove([path]);
    if (error) throw error;
};

const getObjectPath = (imageUrl) => {
    const prefix = `${supabaseUrl.replace(/\/+$/, '')}/storage/v1/object/public/${bucketName}/`;
    if (!imageUrl || !imageUrl.startsWith(prefix)) return null;
    return decodeURIComponent(imageUrl.slice(prefix.length));
};

module.exports = { uploadObject, deleteObject, getObjectPath };
