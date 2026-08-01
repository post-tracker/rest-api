const decodePostId = function decodePostId (hashids, value) {
    let decoded;

    try {
        decoded = hashids.decode(value);
    } catch (decodeError) {
        return null;
    }

    if (decoded.length !== 1 || !Number.isSafeInteger(decoded[0])) {
        return null;
    }

    return decoded[0];
};

module.exports = decodePostId;
