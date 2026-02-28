package esprit.tn.backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class ProductRequest {
    private String title;
    private String description;
    private String price;
    private String comparePrice;
    private String sku;
    private String barcode;
    private Integer inventory;
    private String type;
    private String vendor;
    private List<String> tags;
    private List<String> images;
    private String weight;
    private String color;
    private String material;
    @JsonProperty("imagePath")
    private String imagePath;
    @JsonProperty("imagePathSide")
    private String imagePathSide;
    @JsonProperty("imagePathBack")
    private String imagePathBack;
    @JsonProperty("videoPath")
    private String videoPath;

    // Constructors
    public ProductRequest() {
    }

    public ProductRequest(String title, String description, String price) {
        this.title = title;
        this.description = description;
        this.price = price;
    }

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public String getComparePrice() {
        return comparePrice;
    }

    public void setComparePrice(String comparePrice) {
        this.comparePrice = comparePrice;
    }

    public String getSku() {
        return sku;
    }

    public void setSku(String sku) {
        this.sku = sku;
    }

    public String getBarcode() {
        return barcode;
    }

    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }

    public Integer getInventory() {
        return inventory;
    }

    public void setInventory(Integer inventory) {
        this.inventory = inventory;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getVendor() {
        return vendor;
    }

    public void setVendor(String vendor) {
        this.vendor = vendor;
    }

    public List<String> getTags() {
        return tags;
    }

    public void setTags(List<String> tags) {
        this.tags = tags;
    }

    public List<String> getImages() {
        return images;
    }

    public void setImages(List<String> images) {
        this.images = images;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public String getImagePathSide() {
        return imagePathSide;
    }

    public void setImagePathSide(String imagePathSide) {
        this.imagePathSide = imagePathSide;
    }

    public String getImagePathBack() {
        return imagePathBack;
    }

    public void setImagePathBack(String imagePathBack) {
        this.imagePathBack = imagePathBack;
    }

    public String getVideoPath() {
        return videoPath;
    }

    public void setVideoPath(String videoPath) {
        this.videoPath = videoPath;
    }
}

