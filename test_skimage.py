import numpy as np
from skimage import measure
print("skimage imported successfully")
labels = measure.label(np.array([[1, 0], [0, 1]]))
print(f"Labels found: {labels.max()}")
